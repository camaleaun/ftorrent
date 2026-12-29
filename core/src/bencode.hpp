// Strict, bounded bencode reader. It never copies the input: the text passed to
// parse() must outlive the Document and every Value taken from it.
#pragma once
#include <cstdint>
#include <string_view>
#include <vector>

namespace ft {

enum class Error : uint8_t {
  none,
  too_large,
  truncated,
  syntax,
  trailing_data,
  too_deep,
  too_many_items,
  bad_integer,
  bad_string,
  unsorted_keys,
  missing_field,
  wrong_type,
  bad_piece_length,
  bad_pieces,
  bad_path,
  path_conflict,
  bad_length,
  unsupported,
  hybrid_mismatch,
  hash_failed,
};

const char* error_text(Error error);

namespace bencode {

constexpr uint32_t max_input = 16u * 1024 * 1024;
constexpr uint32_t max_depth = 100;
constexpr uint32_t max_nodes = 1'000'000;

enum class Kind : uint8_t { integer, string, list, dict };

struct Node {
  uint32_t begin;  // first byte of the encoded value
  uint32_t end;    // one past its last byte
  uint32_t data;   // strings: first byte of the content
  uint32_t next;   // index of the node after this whole value
  Kind kind;
};

class Document;

class Value {
 public:
  Value() = default;
  explicit operator bool() const { return doc_ != nullptr; }
  bool is(Kind kind) const;
  std::string_view raw() const;     // the encoded bytes, as hashed for the info dictionary
  std::string_view string() const;  // empty when not a string
  int64_t integer() const;          // 0 when not an integer
  Value find(std::string_view key) const;  // dict lookup; empty Value when absent
  // Lists: items. Dicts: key, value, key, value...
  Value first() const;
  Value next(Value parent) const;

 private:
  friend class Document;
  Value(const Document* doc, uint32_t index) : doc_(doc), index_(index) {}
  const Document* doc_ = nullptr;
  uint32_t index_ = 0;
};

class Document {
 public:
  Error parse(std::string_view input);
  Value root() const { return nodes_.empty() ? Value() : Value(this, 0); }

 private:
  friend class Value;
  std::string_view input_;
  std::vector<Node> nodes_;
};

}  // namespace bencode
}  // namespace ft
