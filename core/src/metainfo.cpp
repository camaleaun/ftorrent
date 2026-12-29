#include "metainfo.hpp"

#include <algorithm>
#include <cstring>

namespace ft {
namespace {

using bencode::Kind;
using bencode::Value;

constexpr uint64_t max_total = uint64_t{1} << 62;
constexpr int64_t max_piece_length = 512 * 1024 * 1024;
constexpr size_t max_path = 4096;
constexpr size_t max_all_paths = 64 * 1024 * 1024;  // a small v2 tree can expand into huge paths
constexpr size_t max_trackers = 100;
constexpr size_t max_tracker_length = 2048;

// Decodes one UTF-8 character. Returns its size, or 0 when the bytes are not valid UTF-8.
size_t decode(std::string_view s, uint32_t& code) {
  const auto at = [&](size_t i) { return static_cast<uint8_t>(s[i]); };
  const uint8_t b = at(0);
  if (b < 0x80) {
    code = b;
    return 1;
  }
  const size_t size = b >= 0xf0 && b < 0xf5 ? 4 : b >= 0xe0 && b < 0xf0 ? 3 : b >= 0xc2 && b < 0xe0 ? 2 : 0;
  if (size == 0 || size > s.size()) return 0;
  code = b & (0xffu >> (size + 1));
  for (size_t i = 1; i < size; ++i) {
    if ((at(i) & 0xc0) != 0x80) return 0;
    code = code << 6 | (at(i) & 0x3fu);
  }
  const bool overlong = (size == 3 && code < 0x800) || (size == 4 && code < 0x10000);
  if (overlong || code > 0x10ffff || (code >= 0xd800 && code < 0xe000)) return 0;
  return size;
}

// Characters Windows refuses in names, control characters, and the invisible direction
// marks that can make "gnp.exe" look like "exe.png".
bool forbidden(uint32_t c) {
  return c < 0x20 || (c >= 0x7f && c < 0xa0) || (c < 0x80 && std::strchr("<>:\"|?*", static_cast<int>(c))) ||
         c == 0x200e || c == 0x200f || c == 0x061c || (c >= 0x202a && c <= 0x202e) || (c >= 0x2066 && c <= 0x2069);
}

char upper(char c) { return c >= 'a' && c <= 'z' ? static_cast<char>(c - 32) : c; }

// CON, NUL, COM1... are devices on Windows, with any extension.
bool reserved(std::string_view name) {
  std::string_view base = name.substr(0, name.find('.'));
  while (!base.empty() && base.back() == ' ') base.remove_suffix(1);
  if (base.size() < 3 || base.size() > 7) return false;
  char text[8] = {};
  for (size_t i = 0; i < base.size(); ++i) text[i] = upper(base[i]);
  const std::string_view up(text, base.size());
  if (up == "CON" || up == "PRN" || up == "AUX" || up == "NUL" || up == "CONIN$" || up == "CONOUT$") return true;
  if (!up.starts_with("COM") && !up.starts_with("LPT")) return false;
  const std::string_view port = up.substr(3);
  return (port.size() == 1 && port[0] >= '0' && port[0] <= '9') || port == "\xc2\xb9" || port == "\xc2\xb2" ||
         port == "\xc2\xb3";
}

bool append_component(std::string& path, std::string_view name) {
  std::string part;
  if (!safe_component(name, part)) return false;
  if (!path.empty()) path += '/';
  path += part;
  return path.size() <= max_path;
}

struct FileList {
  std::vector<File> files;
  uint64_t length = 0;
  size_t path_bytes = 0;

  Error add(File&& file) {
    if (file.length > max_total - length) return Error::bad_length;
    if (file.path.size() > max_all_paths - path_bytes) return Error::too_many_items;
    length += file.length;
    path_bytes += file.path.size();
    files.push_back(std::move(file));
    return Error::none;
  }
};

Error read_length(Value dict, uint64_t& length) {
  const Value v = dict.find("length");
  if (!v) return Error::missing_field;
  if (!v.is(Kind::integer)) return Error::wrong_type;
  if (v.integer() < 0) return Error::bad_length;
  length = static_cast<uint64_t>(v.integer());
  return Error::none;
}

// Flags from BEP 47. Links could point outside the download folder, so they are refused.
Error read_attributes(Value dict, File& file) {
  const std::string_view attr = dict.find("attr").string();
  if (attr.find('l') != std::string_view::npos || dict.find("symlink path")) return Error::unsupported;
  file.pad = attr.find('p') != std::string_view::npos;
  return Error::none;
}

Error read_files_v1(Value info, const std::string& name, FileList& out) {
  const Value list = info.find("files");
  if (!list) {
    File file;
    file.path = name;
    if (const Error e = read_attributes(info, file); e != Error::none) return e;
    if (const Error e = read_length(info, file.length); e != Error::none) return e;
    if (file.pad) return Error::unsupported;
    return out.add(std::move(file));
  }
  if (!list.is(Kind::list) || info.find("length")) return Error::wrong_type;
  for (Value item = list.first(); item; item = item.next(list)) {
    if (!item.is(Kind::dict)) return Error::wrong_type;
    File file;
    file.path = name;
    if (const Error e = read_attributes(item, file); e != Error::none) return e;
    if (const Error e = read_length(item, file.length); e != Error::none) return e;
    const Value path = item.find("path");
    if (!path) return Error::missing_field;
    if (!path.is(Kind::list)) return Error::wrong_type;
    if (!path.first()) return Error::bad_path;
    for (Value part = path.first(); part; part = part.next(path)) {
      if (!part.is(Kind::string)) return Error::wrong_type;
      if (!append_component(file.path, part.string())) return Error::bad_path;
    }
    if (const Error e = out.add(std::move(file)); e != Error::none) return e;
  }
  return out.files.empty() ? Error::missing_field : Error::none;
}

// Recursion is bounded by bencode::max_depth.
Error read_tree(Value dir, const std::string& prefix, FileList& out) {
  for (Value key = dir.first(); key;) {
    const Value node = key.next(dir);
    if (!node.is(Kind::dict)) return Error::wrong_type;
    std::string path = prefix;
    if (!append_component(path, key.string())) return Error::bad_path;
    const Value leaf = node.first();
    if (!leaf) return Error::missing_field;
    if (leaf.string().empty()) {  // the empty key marks a file and must be alone
      const Value entry = leaf.next(node);
      if (!entry.is(Kind::dict) || entry.next(node)) return Error::wrong_type;
      File file;
      file.path = std::move(path);
      if (const Error e = read_attributes(entry, file); e != Error::none) return e;
      if (file.pad) return Error::unsupported;
      if (const Error e = read_length(entry, file.length); e != Error::none) return e;
      const std::string_view root = entry.find("pieces root").string();
      if (root.size() != (file.length ? 32u : 0u)) return Error::bad_pieces;
      file.has_root = file.length != 0;
      std::copy(root.begin(), root.end(), file.pieces_root.begin());
      if (const Error e = out.add(std::move(file)); e != Error::none) return e;
    } else if (const Error e = read_tree(node, path, out); e != Error::none) {
      return e;
    }
    key = node.next(dir);
  }
  return Error::none;
}

// Two entries must not land on the same file, nor one inside another. Windows ignores
// case; only ASCII is folded here, so whoever creates the files must not overwrite.
bool paths_conflict(const std::vector<File>& files) {
  std::vector<std::string> keys;
  keys.reserve(files.size());
  for (const File& file : files) {
    if (file.pad) continue;
    std::string key = file.path;
    // '/' becomes the lowest character used, so a folder's content sorts right after it.
    for (char& c : key) c = c == '/' ? '\x01' : upper(c);
    keys.push_back(std::move(key));
  }
  std::sort(keys.begin(), keys.end());
  for (size_t i = 1; i < keys.size(); ++i) {
    const std::string& a = keys[i - 1];
    const std::string& b = keys[i];
    if (b.starts_with(a) && (b.size() == a.size() || b[a.size()] == '\x01')) return true;
  }
  return false;
}

// A hybrid torrent describes the same files twice; a difference is an attack or a bug.
Error merge_hybrid(std::vector<File>& v1, const std::vector<File>& v2) {
  size_t i = 0;
  for (File& file : v1) {
    if (file.pad) continue;
    if (i == v2.size() || file.path != v2[i].path || file.length != v2[i].length) return Error::hybrid_mismatch;
    file.has_root = v2[i].has_root;
    file.pieces_root = v2[i].pieces_root;
    ++i;
  }
  return i == v2.size() ? Error::none : Error::hybrid_mismatch;
}

void add_tracker(Value value, std::vector<std::string>& trackers) {
  const std::string_view url = value.string();
  if (trackers.size() >= max_trackers || url.size() > max_tracker_length) return;
  if (!url.starts_with("https://") && !url.starts_with("http://") && !url.starts_with("udp://")) return;
  for (const char c : url) {
    if (c <= ' ' || c >= 0x7f) return;
  }
  if (std::find(trackers.begin(), trackers.end(), url) == trackers.end()) trackers.emplace_back(url);
}

Error read(std::string_view torrent, Metainfo& out) {
  bencode::Document document;
  if (const Error e = document.parse(torrent); e != Error::none) return e;
  const Value root = document.root();
  if (!root.is(Kind::dict)) return Error::wrong_type;
  const Value info = root.find("info");
  if (!info) return Error::missing_field;
  if (!info.is(Kind::dict)) return Error::wrong_type;

  const Value version = info.find("meta version");
  if (version && (!version.is(Kind::integer) || version.integer() != 2)) return Error::unsupported;
  out.v2 = static_cast<bool>(version);
  const Value pieces = info.find("pieces");
  out.v1 = static_cast<bool>(pieces);
  if (!out.v1 && !out.v2) return Error::missing_field;

  const Value name = info.find("name");
  if (!name) return Error::missing_field;
  if (!name.is(Kind::string)) return Error::wrong_type;
  if (!safe_component(name.string(), out.name)) return Error::bad_path;

  const Value piece_length = info.find("piece length");
  if (!piece_length) return Error::missing_field;
  const int64_t size = piece_length.integer();
  if (size <= 0 || size > max_piece_length) return Error::bad_piece_length;
  if (out.v2 && (size < 16 * 1024 || (size & (size - 1)) != 0)) return Error::bad_piece_length;
  out.piece_length = static_cast<uint32_t>(size);

  FileList list_v2;
  if (out.v2) {
    const Value tree = info.find("file tree");
    if (!tree) return Error::missing_field;
    if (!tree.is(Kind::dict)) return Error::wrong_type;
    // A single file named like the torrent is saved directly, not inside a folder.
    const Value key = tree.first();
    if (!key) return Error::missing_field;
    const Value node = key.next(tree);
    const Value leaf = node.first();
    const bool single = !node.next(tree) && key.string() == name.string() && leaf && leaf.string().empty();
    if (const Error e = read_tree(tree, single ? std::string() : out.name, list_v2); e != Error::none) return e;
    if (!sha256(info.raw(), out.info_hash_v2)) return Error::hash_failed;
  }
  if (out.v1) {
    FileList list;
    if (const Error e = read_files_v1(info, out.name, list); e != Error::none) return e;
    out.files = std::move(list.files);
    out.total_length = list.length;
    if (!pieces.is(Kind::string)) return Error::wrong_type;
    const uint64_t count = out.total_length / out.piece_length + (out.total_length % out.piece_length != 0);
    const size_t bytes = pieces.string().size();
    if (bytes % 20 != 0 || bytes / 20 != count) return Error::bad_pieces;
    out.piece_hashes = pieces.string();
    if (!sha1(info.raw(), out.info_hash_v1)) return Error::hash_failed;
    if (out.v2) {
      if (const Error e = merge_hybrid(out.files, list_v2.files); e != Error::none) return e;
    }
  } else {
    out.files = std::move(list_v2.files);
    out.total_length = list_v2.length;
  }
  if (paths_conflict(out.files)) return Error::path_conflict;

  out.is_private = info.find("private").integer() == 1;
  const Value tiers = root.find("announce-list");
  if (tiers.is(Kind::list)) {
    for (Value tier = tiers.first(); tier; tier = tier.next(tiers)) {
      for (Value url = tier.is(Kind::list) ? tier.first() : Value(); url; url = url.next(tier))
        add_tracker(url, out.trackers);
    }
  }
  add_tracker(root.find("announce"), out.trackers);
  return Error::none;
}

}  // namespace

bool safe_component(std::string_view name, std::string& out) {
  out.clear();
  if (name.empty() || name == "." || name == "..") return false;
  size_t units = 0;  // Windows limits names to 255 UTF-16 units
  for (size_t i = 0; i < name.size();) {
    uint32_t code = 0;
    const size_t size = decode(name.substr(i), code);
    if (size != 0 && (code == 0 || code == '/' || code == '\\')) return false;
    if (size == 0 || forbidden(code)) {
      out += '_';
      i += size ? size : 1;
      ++units;
    } else {
      out.append(name.substr(i, size));
      i += size;
      units += size == 4 ? 2 : 1;
    }
    if (units > 254) return false;  // one less, as a reserved name gains a character
  }
  // Windows drops trailing dots and spaces, which would change the name behind our back.
  if (out.back() == '.' || out.back() == ' ') out.back() = '_';
  if (reserved(out)) out.insert(out.begin(), '_');
  return true;
}

Error read_metainfo(std::string_view torrent, Metainfo& out) {
  out = Metainfo();
  const Error error = read(torrent, out);
  if (error != Error::none) out = Metainfo();
  return error;
}

}  // namespace ft
