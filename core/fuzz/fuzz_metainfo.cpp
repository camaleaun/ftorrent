// Feeds random data to the reader and checks that whatever it accepts is safe to use.
#include <cstdlib>

#include "metainfo.hpp"

namespace {

void require(bool ok) {
  if (!ok) std::abort();
}

void check_path(const std::string& path) {
  require(!path.empty());
  size_t start = 0;
  while (start <= path.size()) {
    size_t end = path.find('/', start);
    if (end == std::string::npos) end = path.size();
    const std::string part = path.substr(start, end - start);
    require(!part.empty() && part != "." && part != "..");
    require(part.back() != '.' && part.back() != ' ');
    for (const char c : part) require(static_cast<unsigned char>(c) >= 0x20 && c != '\\' && c != ':');
    std::string again;
    require(ft::safe_component(part, again) && again == part);
    start = end + 1;
  }
}

}  // namespace

extern "C" int LLVMFuzzerTestOneInput(const uint8_t* data, size_t size) {
  ft::Metainfo m;
  if (ft::read_metainfo({reinterpret_cast<const char*>(data), size}, m) != ft::Error::none) {
    require(m.files.empty());
    return 0;
  }
  require((m.v1 || m.v2) && !m.files.empty() && m.piece_length > 0);
  uint64_t total = 0;
  for (const ft::File& file : m.files) {
    check_path(file.path);
    total += file.length;
  }
  require(total == m.total_length);
  if (m.v1) require(m.piece_hashes.size() / 20 == (total + m.piece_length - 1) / m.piece_length);
  return 0;
}
