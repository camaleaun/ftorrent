#include <cstdio>
#include <string>

#include "metainfo.hpp"

using ft::Error;
using ft::Metainfo;

namespace {

int failures = 0;
int checks = 0;

void check(bool ok, const char* text, int line) {
  ++checks;
  if (ok) return;
  ++failures;
  std::printf("FAIL line %d: %s\n", line, text);
}
#define CHECK(x) check((x), #x, __LINE__)

std::string s(std::string_view text) { return std::to_string(text.size()) + ":" + std::string(text); }
std::string n(int64_t value) { return "i" + std::to_string(value) + "e"; }
std::string repeat(std::string_view text, size_t count) {
  std::string out;
  for (size_t i = 0; i < count; ++i) out += text;
  return out;
}

template <size_t N>
std::string hex(const std::array<uint8_t, N>& bytes) {
  std::string out;
  char two[3];
  for (const uint8_t b : bytes) {
    std::snprintf(two, sizeof two, "%02x", b);
    out += two;
  }
  return out;
}

Error bencode(std::string_view text) { return ft::bencode::Document().parse(text); }

Error torrent(const std::string& info, Metainfo& m, const std::string& before = "") {
  return ft::read_metainfo("d" + before + "4:info" + info + "e", m);
}
Error torrent(const std::string& info) {
  Metainfo m;
  return torrent(info, m);
}

const std::string piece = repeat("h", 20);
const std::string root32 = repeat("r", 32);

std::string single(const std::string& name, int64_t length, int64_t piece_length, const std::string& pieces) {
  return "d6:length" + n(length) + "4:name" + s(name) + "12:piece length" + n(piece_length) + "6:pieces" + s(pieces) + "e";
}
std::string entry(int64_t length, const std::string& parts, const std::string& attr = "") {
  return "d" + (attr.empty() ? "" : "4:attr" + s(attr)) + "6:length" + n(length) + "4:pathl" + parts + "ee";
}
std::string multi(const std::string& entries, size_t pieces = 1) {
  return "d5:filesl" + entries + "e4:name3:dir12:piece lengthi16384e6:pieces" + s(repeat(piece, pieces)) + "e";
}
std::string leaf(int64_t length) {
  return "d0:d6:length" + n(length) + (length ? "11:pieces root" + s(root32) : "") + "ee";
}
std::string v2(const std::string& tree, const std::string& name = "dir", int64_t piece_length = 16384) {
  return "d9:file treed" + tree + "e12:meta versioni2e4:name" + s(name) + "12:piece length" + n(piece_length) + "e";
}

void test_bencode() {
  CHECK(bencode("i0e") == Error::none);
  CHECK(bencode("i-9223372036854775808e") == Error::none);
  CHECK(bencode("i9223372036854775807e") == Error::none);
  CHECK(bencode("i9223372036854775808e") == Error::bad_integer);
  CHECK(bencode("i-9223372036854775809e") == Error::bad_integer);
  CHECK(bencode("i99999999999999999999999e") == Error::bad_integer);
  for (const char* bad : {"ie", "i-e", "i-0e", "i01e", "i-01e", "i 1e", "i1.5e", "i+1e"}) CHECK(bencode(bad) == Error::bad_integer);
  CHECK(bencode("0:") == Error::none);
  CHECK(bencode("01:a") == Error::bad_string);
  CHECK(bencode("1a") == Error::bad_string);
  CHECK(bencode("5:abc") == Error::truncated);
  CHECK(bencode("4294967297:a") == Error::truncated);
  CHECK(bencode("99999999999999999999:a") == Error::truncated);
  for (const char* bad : {"", "i1", "1", "l", "d", "d1:a", "li1e"}) CHECK(bencode(bad) == Error::truncated);
  for (const char* bad : {"e", "x", "-1:a", "d1:ae", "di1ei1ee", "dlei1ee"}) CHECK(bencode(bad) == Error::syntax);
  CHECK(bencode("i1ei2e") == Error::trailing_data);
  CHECK(bencode("d1:ai1e1:bi2ee") == Error::none);
  CHECK(bencode("d1:bi1e1:ai2ee") == Error::unsorted_keys);
  CHECK(bencode("d1:ai1e1:ai2ee") == Error::unsorted_keys);
  CHECK(bencode(repeat("l", 100) + repeat("e", 100)) == Error::none);
  CHECK(bencode(repeat("l", 101) + repeat("e", 101)) == Error::too_deep);
  CHECK(bencode(repeat("d1:a", 1'000'000)) == Error::too_deep);  // the CVE-2020-8437 pattern
  CHECK(bencode("l" + repeat("0:", 999'999) + "e") == Error::none);
  CHECK(bencode("l" + repeat("0:", 1'000'000) + "e") == Error::too_many_items);
  CHECK(bencode(std::string(ft::bencode::max_input + 1, 'l')) == Error::too_large);

  ft::bencode::Document d;
  CHECK(d.parse("d1:ali1e2:xye1:bd1:ci-7eee") == Error::none);
  const auto list = d.root().find("a");
  CHECK(list.raw() == "li1e2:xye");
  CHECK(list.first().integer() == 1);
  CHECK(list.first().next(list).string() == "xy");
  CHECK(!list.first().next(list).next(list));
  CHECK(d.root().find("b").find("c").integer() == -7);
  CHECK(!d.root().find("c"));
  CHECK(d.root().find("a").integer() == 0);
}

void test_names() {
  std::string out;
  const auto name = [&](std::string_view text) { return ft::safe_component(text, out) ? out : std::string("<refused>"); };
  for (const std::string_view bad : {std::string_view(""), std::string_view("."), std::string_view(".."), std::string_view("a/b"),
                                     std::string_view("..\\x"), std::string_view("a\0b", 3)})
    CHECK(name(bad) == "<refused>");
  CHECK(name("movie.mkv") == "movie.mkv");
  CHECK(name("caf\xc3\xa9") == "caf\xc3\xa9");
  CHECK(name("C:evil") == "C_evil");
  CHECK(name("file.txt:stream") == "file.txt_stream");
  CHECK(name("a<b>c|d?e*f\"") == "a_b_c_d_e_f_");
  CHECK(name("tab\there") == "tab_here");
  CHECK(name("dots...") == "dots.._");
  CHECK(name("space ") == "space_");
  CHECK(name("...") == ".._");
  for (const char* device : {"CON", "nul.txt", "Com1", "LPT9.a.b", "aux .c", "CONIN$", "com\xc2\xb9"}) CHECK(name(device) == "_" + std::string(device));
  CHECK(name("COM10") == "COM10");
  CHECK(name("console") == "console");
  CHECK(name("x\xe2\x80\xaegnp.exe") == "x_gnp.exe");  // right-to-left override
  CHECK(name("bad\xff\xc0\xaf") == "bad___");             // invalid and overlong UTF-8
  CHECK(name("\xed\xa0\x80") == "___");                   // surrogate
  CHECK(name("\xf0\x9f\x98\x80") == "\xf0\x9f\x98\x80");
  CHECK(name(std::string(254, 'a')) == std::string(254, 'a'));
  CHECK(name(std::string(255, 'a')) == "<refused>");
}

void test_v1() {
  Metainfo m;
  // Expected hashes computed with an independent implementation (Node.js crypto).
  CHECK(torrent(single("a.txt", 20000, 16384, piece + piece), m,
                "8:announce20:udp://t.example:6969" "13:announce-listll20:udp://t.example:6969el18:https://t.example/8:file:///ee") == Error::none);
  CHECK(m.v1 && !m.v2 && !m.is_private);
  CHECK(hex(m.info_hash_v1) == "549c8505f4d4792362c81ac63fdab86c155949da");
  CHECK(m.files.size() == 1 && m.files[0].path == "a.txt" && m.files[0].length == 20000);
  CHECK(m.total_length == 20000 && m.piece_length == 16384 && m.piece_hashes == piece + piece);
  CHECK(m.trackers.size() == 2 && m.trackers[1] == "https://t.example/");

  CHECK(torrent(multi(entry(1, "1:a") + entry(3, "1:b5:c.txt")), m) == Error::none);
  CHECK(m.files.size() == 2 && m.files[1].path == "dir/b/c.txt" && m.total_length == 4);
  CHECK(torrent(multi(entry(1, "1:a") + entry(16383, "4:.pad5:16383", "p") + entry(1, "1:b"), 2), m) == Error::none);
  CHECK(m.files[1].pad && !m.files[2].pad);

  CHECK(torrent(multi(entry(1, "2:..5:a.txt"))) == Error::bad_path);
  CHECK(torrent(multi(entry(1, "8:../a.txt"))) == Error::bad_path);
  CHECK(torrent(multi(entry(1, "0:"))) == Error::bad_path);
  CHECK(torrent(multi(entry(1, ""))) == Error::bad_path);
  CHECK(torrent(single("..", 1, 16384, piece)) == Error::bad_path);
  CHECK(torrent(multi(entry(1, "1:a") + entry(1, "1:A"))) == Error::path_conflict);
  CHECK(torrent(multi(entry(1, "1:a") + entry(1, "3:a-b") + entry(1, "1:a1:b"))) == Error::path_conflict);
  CHECK(torrent(multi(entry(1, "1:?") + entry(1, "1:*"))) == Error::path_conflict);  // equal once sanitized
  CHECK(torrent(multi(entry(1, "1:a", "l"))) == Error::unsupported);
  CHECK(torrent(multi("")) == Error::missing_field);

  CHECK(torrent(single("a", -1, 16384, piece)) == Error::bad_length);
  CHECK(torrent(single("a", INT64_MAX, 16384, piece)) == Error::bad_length);
  CHECK(torrent(multi(entry(int64_t{1} << 62, "1:a") + entry(1, "1:b"))) == Error::bad_length);
  CHECK(torrent(single("a", 1, 0, piece)) == Error::bad_piece_length);
  CHECK(torrent(single("a", 1, -16384, piece)) == Error::bad_piece_length);
  CHECK(torrent(single("a", 1, int64_t{1} << 32, piece)) == Error::bad_piece_length);
  CHECK(torrent(single("a", 1, 16384, "")) == Error::bad_pieces);
  CHECK(torrent(single("a", 1, 16384, piece + piece)) == Error::bad_pieces);
  CHECK(torrent(single("a", 1, 16384, "short")) == Error::bad_pieces);
  CHECK(torrent("de") == Error::missing_field);
  CHECK(torrent("i1e") == Error::wrong_type);
  CHECK(ft::read_metainfo("de", m) == Error::missing_field);
  CHECK(ft::read_metainfo("le", m) == Error::wrong_type);
  CHECK(m.files.empty() && m.name.empty());
}

void test_v2() {
  Metainfo m;
  CHECK(torrent(v2("5:a.txt" + leaf(20000), "a.txt"), m) == Error::none);
  CHECK(m.v2 && !m.v1 && m.files.size() == 1 && m.files[0].path == "a.txt" && m.files[0].has_root);
  CHECK(hex(m.info_hash_v2) == "55ce0d1defbbd2619a5daa9e836ee67e86ec1ce6d32eeaaf47a9ee0a06e472e7");
  CHECK(torrent(v2("1:ad1:b" + leaf(5) + "e1:c" + leaf(0)), m) == Error::none);
  CHECK(m.files.size() == 2 && m.files[0].path == "dir/a/b" && m.files[1].path == "dir/c" && !m.files[1].has_root);
  CHECK(torrent(v2("2:.." + leaf(5))) == Error::bad_path);
  CHECK(torrent(v2("1:A" + leaf(5) + "1:a" + leaf(5))) == Error::path_conflict);
  CHECK(torrent(v2("1:ad0:d6:lengthi5eee")) == Error::bad_pieces);
  CHECK(torrent(v2("1:ade")) == Error::missing_field);
  CHECK(torrent(v2("")) == Error::missing_field);
  CHECK(torrent(v2("1:a" + leaf(5), "dir", 16385)) == Error::bad_piece_length);
  CHECK(torrent(v2("1:a" + leaf(5), "dir", 8192)) == Error::bad_piece_length);
  CHECK(torrent("d9:file treede12:meta versioni3ee") == Error::unsupported);
  CHECK(torrent(v2(repeat("1:ad", 200) + repeat("e", 200))) == Error::too_deep);

  // Long folder names shared by many files: few bytes in, a lot of path text out.
  std::string many;
  char key[16];
  for (int i = 0; i < 100'000; ++i) {
    std::snprintf(key, sizeof key, "6:%06d", i);
    many += key + leaf(0);
  }
  std::string tree = many;
  for (int i = 0; i < 15; ++i) tree = "250:" + std::string(250, 'x') + "d" + tree + "e";
  CHECK(torrent(v2(tree)) == Error::too_many_items);
}

void test_hybrid() {
  const auto hybrid = [](const std::string& files, const std::string& tree, size_t pieces) {
    return "d9:file treed" + tree + "e5:filesl" + files + "e12:meta versioni2e4:name3:dir12:piece lengthi16384e6:pieces" +
           s(repeat(piece, pieces)) + "e";
  };
  const std::string tree = "1:a" + leaf(1) + "1:b" + leaf(2);
  const std::string pad = entry(16383, "4:.pad5:16383", "p");
  Metainfo m;
  CHECK(torrent(hybrid(entry(1, "1:a") + pad + entry(2, "1:b"), tree, 2), m) == Error::none);
  CHECK(m.v1 && m.v2 && m.files.size() == 3 && m.files[0].has_root && !m.files[1].has_root && m.files[2].has_root);
  CHECK(torrent(hybrid(entry(1, "1:a") + pad + entry(3, "1:b"), tree, 2)) == Error::hybrid_mismatch);
  CHECK(torrent(hybrid(entry(1, "1:a") + pad + entry(2, "1:c"), tree, 2)) == Error::hybrid_mismatch);
  CHECK(torrent(hybrid(entry(1, "1:a"), tree, 1)) == Error::hybrid_mismatch);
}

}  // namespace

int main() {
  test_bencode();
  test_names();
  test_v1();
  test_v2();
  test_hybrid();
  std::printf("%d checks, %d failures\n", checks, failures);
  return failures ? 1 : 0;
}
