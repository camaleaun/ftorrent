// Reads a .torrent file (v1, v2 and hybrid) into plain data that is safe to use:
// paths are relative and sanitized, sizes are checked and add up.
#pragma once
#include <cstdint>
#include <string>
#include <string_view>
#include <vector>

#include "bencode.hpp"
#include "hash.hpp"

namespace ft {

struct File {
  std::string path;  // UTF-8, '/' between folders, relative to the download folder
  uint64_t length = 0;
  bool pad = false;       // v1 filler: counts for piece positions, never written to disk
  bool has_root = false;  // v2: pieces_root is set
  Sha256 pieces_root{};
};

struct Metainfo {
  std::string name;
  uint32_t piece_length = 0;
  uint64_t total_length = 0;  // v1 with filler when present, v2 otherwise
  bool v1 = false;
  bool v2 = false;
  bool is_private = false;
  Sha1 info_hash_v1{};
  Sha256 info_hash_v2{};
  std::string piece_hashes;  // v1: 20 bytes per piece
  std::vector<File> files;
  std::vector<std::string> trackers;
};

// Turns one name from a torrent into one safe file or folder name. False when the
// name is an attempt to leave the folder (empty, ".", "..", separators, NUL) or too long.
bool safe_component(std::string_view name, std::string& out);

// On error, out is left empty.
Error read_metainfo(std::string_view torrent, Metainfo& out);

}  // namespace ft
