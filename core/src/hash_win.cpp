// Windows 10 or later: the algorithm pseudo-handles need no setup or cleanup.
#include "hash.hpp"

#include <windows.h>
#include <bcrypt.h>

namespace ft {
namespace {

bool hash(BCRYPT_ALG_HANDLE algorithm, std::string_view data, uint8_t* out, ULONG size) {
  if (data.size() > 0xffffffffu) return false;
  auto* bytes = reinterpret_cast<PUCHAR>(const_cast<char*>(data.data()));
  return BCryptHash(algorithm, nullptr, 0, bytes, static_cast<ULONG>(data.size()), out, size) >= 0;
}

}  // namespace

bool sha1(std::string_view data, Sha1& out) { return hash(BCRYPT_SHA1_ALG_HANDLE, data, out.data(), 20); }
bool sha256(std::string_view data, Sha256& out) { return hash(BCRYPT_SHA256_ALG_HANDLE, data, out.data(), 32); }

}  // namespace ft
