// Hashes from the operating system, so no cryptography is bundled.
#pragma once
#include <array>
#include <cstdint>
#include <string_view>

namespace ft {

using Sha1 = std::array<uint8_t, 20>;
using Sha256 = std::array<uint8_t, 32>;

bool sha1(std::string_view data, Sha1& out);
bool sha256(std::string_view data, Sha256& out);

}  // namespace ft
