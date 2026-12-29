#include "bencode.hpp"

namespace ft {

const char* error_text(Error error) {
  switch (error) {
    case Error::none: return "ok";
    case Error::too_large: return "file too large";
    case Error::truncated: return "unexpected end of data";
    case Error::syntax: return "malformed data";
    case Error::trailing_data: return "extra data at the end";
    case Error::too_deep: return "nested too deeply";
    case Error::too_many_items: return "too many items";
    case Error::bad_integer: return "malformed number";
    case Error::bad_string: return "malformed text";
    case Error::unsorted_keys: return "keys repeated or out of order";
    case Error::missing_field: return "missing field";
    case Error::wrong_type: return "field of the wrong type";
    case Error::bad_piece_length: return "invalid piece length";
    case Error::bad_pieces: return "invalid piece hashes";
    case Error::bad_path: return "unsafe file name";
    case Error::path_conflict: return "two files share a path";
    case Error::bad_length: return "invalid file length";
    case Error::unsupported: return "unsupported torrent";
    case Error::hybrid_mismatch: return "v1 and v2 file lists differ";
    case Error::hash_failed: return "hash failed";
  }
  return "unknown error";
}

namespace bencode {
namespace {

bool digit(char c) { return c >= '0' && c <= '9'; }

// Reads "i<number>e" at pos. No leading zeros, no "-0", must fit in int64_t.
Error read_integer(std::string_view in, uint32_t& pos, int64_t& value) {
  uint32_t p = pos + 1;
  const bool negative = p < in.size() && in[p] == '-';
  if (negative) ++p;
  const uint32_t start = p;
  const uint64_t limit = negative ? uint64_t{1} << 63 : (uint64_t{1} << 63) - 1;
  uint64_t n = 0;
  for (; p < in.size() && digit(in[p]); ++p) {
    const uint64_t d = static_cast<uint64_t>(in[p] - '0');
    if (n > (limit - d) / 10) return Error::bad_integer;
    n = n * 10 + d;
  }
  if (p >= in.size()) return Error::truncated;
  if (in[p] != 'e' || p == start) return Error::bad_integer;
  if (in[start] == '0' && (negative || p - start > 1)) return Error::bad_integer;
  value = static_cast<int64_t>(negative ? 0 - n : n);
  pos = p + 1;
  return Error::none;
}

// Reads "<length>:<bytes>" at pos.
Error read_string(std::string_view in, uint32_t& pos, uint32_t& data) {
  uint32_t p = pos;
  uint32_t length = 0;
  for (; p < in.size() && digit(in[p]); ++p) {
    length = length * 10 + static_cast<uint32_t>(in[p] - '0');
    if (length > in.size()) return Error::truncated;  // also keeps length from overflowing
  }
  if (p >= in.size()) return Error::truncated;
  if (in[p] != ':' || (in[pos] == '0' && p - pos > 1)) return Error::bad_string;
  ++p;
  if (length > in.size() - p) return Error::truncated;
  data = p;
  pos = p + length;
  return Error::none;
}

struct Frame {
  uint32_t node;
  bool dict;
  bool want_key;
  bool has_key;
  std::string_view key;
};

}  // namespace

Error Document::parse(std::string_view input) {
  nodes_.clear();
  input_ = input;
  if (input.size() > max_input) return Error::too_large;

  // An explicit stack: hostile nesting cannot exhaust the thread's stack.
  Frame stack[max_depth];
  uint32_t depth = 0;
  uint32_t pos = 0;
  const auto fail = [this](Error error) {
    nodes_.clear();
    return error;
  };

  for (;;) {
    if (pos >= input.size()) return fail(Error::truncated);
    const char c = input[pos];
    Frame* top = depth ? &stack[depth - 1] : nullptr;

    if (top && c == 'e') {
      if (top->dict && !top->want_key) return fail(Error::syntax);  // key without a value
      ++pos;
      nodes_[top->node].end = pos;
      nodes_[top->node].next = static_cast<uint32_t>(nodes_.size());
      --depth;
    } else {
      const bool is_key = top && top->dict && top->want_key;
      if (is_key && !digit(c)) return fail(Error::syntax);
      if (nodes_.size() >= max_nodes) return fail(Error::too_many_items);
      const uint32_t index = static_cast<uint32_t>(nodes_.size());
      Node node{pos, 0, 0, index + 1, Kind::string};

      if (c == 'l' || c == 'd') {
        if (depth == max_depth) return fail(Error::too_deep);
        node.kind = c == 'd' ? Kind::dict : Kind::list;
        nodes_.push_back(node);
        stack[depth++] = Frame{index, c == 'd', true, false, {}};
        ++pos;
        continue;
      }
      if (c == 'i') {
        int64_t ignored;
        if (const Error e = read_integer(input, pos, ignored); e != Error::none) return fail(e);
        node.kind = Kind::integer;
      } else if (digit(c)) {
        if (const Error e = read_string(input, pos, node.data); e != Error::none) return fail(e);
      } else {
        return fail(Error::syntax);
      }
      node.end = pos;
      nodes_.push_back(node);

      if (is_key) {
        const std::string_view key = input.substr(node.data, node.end - node.data);
        if (top->has_key && key <= top->key) return fail(Error::unsorted_keys);
        top->key = key;
        top->has_key = true;
        top->want_key = false;
        continue;
      }
    }

    // A value has just been completed.
    if (depth == 0) break;
    stack[depth - 1].want_key = true;
  }
  if (pos != input.size()) return fail(Error::trailing_data);
  return Error::none;
}

bool Value::is(Kind kind) const { return doc_ && doc_->nodes_[index_].kind == kind; }

std::string_view Value::raw() const {
  if (!doc_) return {};
  const Node& n = doc_->nodes_[index_];
  return doc_->input_.substr(n.begin, n.end - n.begin);
}

std::string_view Value::string() const {
  if (!is(Kind::string)) return {};
  const Node& n = doc_->nodes_[index_];
  return doc_->input_.substr(n.data, n.end - n.data);
}

int64_t Value::integer() const {
  if (!is(Kind::integer)) return 0;
  uint32_t pos = doc_->nodes_[index_].begin;
  int64_t value = 0;
  read_integer(doc_->input_, pos, value);  // already validated by parse()
  return value;
}

Value Value::first() const {
  if (!is(Kind::list) && !is(Kind::dict)) return {};
  return index_ + 1 < doc_->nodes_[index_].next ? Value(doc_, index_ + 1) : Value();
}

Value Value::next(Value parent) const {
  if (!doc_ || !parent.doc_) return {};
  const uint32_t after = doc_->nodes_[index_].next;
  return after < doc_->nodes_[parent.index_].next ? Value(doc_, after) : Value();
}

Value Value::find(std::string_view key) const {
  if (!is(Kind::dict)) return {};
  for (Value k = first(); k;) {
    const Value v = k.next(*this);
    if (k.string() == key) return v;
    k = v.next(*this);
  }
  return {};
}

}  // namespace bencode
}  // namespace ft
