// The made-up program behind the screens, until there is an engine: three invented torrents that can be started, paused,
// stopped, moved and removed. Only release candidates carry it, and nothing of it is kept: they are back as they were
// each time the app opens. The names are made up, the hosts end in .invalid and the addresses are the ones reserved for
// documentation.
//
// The words are in the screens: "paused" is a state, "time" and "known" are patterns. Nothing here changes by itself.
#include <algorithm>
#include <iterator>

#include "forge_program.hpp"

namespace {

using Text = const char*;
using Rows = std::vector<forge::Row>;

// Running is downloading or, when complete, seeding. Stopped is out of the queue, and finished when complete.
enum class State { Running, Queued, Paused, Stopped };

struct Table {
  const Text* cells;  // row by row; the first cell of each is also its id
  int rows, columns;
};

struct Torrent {
  Text id;
  State state;
  bool complete;
  Text name, size, done, uploaded, ratio, added, completed;
  Text folder, identifier, comment, downloaded, minutes, seconds;
  // What it shows while it runs. The numbers known stay.
  Text down, up, left_minutes, left_seconds, availability, seeds, peers;
  Text seeds_known, peers_known;
  Table peer_list, piece_list, file_list;
};

const Text A_PEERS[] = {
    "192.0.2.10", "SampleClient 1.0", "D", "100.0", "900 kB/s", "", "4", "", "310 MB", "",
    "198.51.100.7", "ExamplePeer 0.3", "DU", "62.1", "533 kB/s", "12.0 kB/s", "2", "4.1 MB", "126 MB", "1.1 MB/s",
};
const Text A_PIECES[] = {
    "120", "1.00 MB", "64", "75.0%", "48", "36", "fast",
    "121", "1.00 MB", "64", "20.3%", "13", "35", "slow",
};
const Text A_FILES[] = {"Made-up sample Alpha.bin", "1.20 GB", "436 MB", "35.5", "1229", "35.5%", "normal"};
const Text B_PEERS[] = {"203.0.113.5", "SampleClient 1.0", "U", "41.7", "", "35.0 kB/s", "", "6.0 MB", "", "80.0 kB/s"};
const Text B_FILES[] = {
    "Made-up sample Beta/notes.txt", "4.0 MB", "4.0 MB", "100.0", "4", "100.0%", "normal",
    "Made-up sample Beta/data.bin", "20.0 MB", "20.0 MB", "100.0", "20", "100.0%", "normal",
};
const Text C_PEERS[] = {"192.0.2.44", "ExamplePeer 0.3", "D", "100.0", "850 kB/s", "", "3", "", "84.0 MB", ""};
const Text C_PIECES[] = {"84", "1.00 MB", "64", "50.0%", "32", "8", "fast"};
const Text C_FILES[] = {"Made-up sample Gamma.bin", "700 MB", "84.0 MB", "12.0", "700", "12.0%", "normal"};

// In the order of the list, which is the one of the queue: the stopped ones are last.
Torrent g_torrents[] = {
    {"a", State::Running, false,
     "Made-up sample Alpha.bin", "1.20 GB", "35.5%", "4.1 MB", "0.009", "2026-12-31 09:00", "",
     "~/Downloads", "0000000000000000000000000000000000000001", "Invented example, nothing to download.", "436 MB", "5", "2",
     "1.4 MB/s", "12.0 kB/s", "8", "40", "36.354", "36", "2", "796", "303",
     {A_PEERS, 2, 10}, {A_PIECES, 2, 7}, {A_FILES, 1, 7}},
    {"c", State::Queued, false,
     "Made-up sample Gamma.bin", "700 MB", "12.0%", "0 B", "0.000", "2026-12-31 09:20", "",
     "~/Downloads", "0000000000000000000000000000000000000003", "", "84.0 MB", "1", "39",
     "850 kB/s", "", "12", "22", "8.120", "8", "1", "54", "21",
     {C_PEERS, 1, 10}, {C_PIECES, 1, 7}, {C_FILES, 1, 7}},
    {"b", State::Stopped, true,
     "Made-up sample Beta", "24.0 MB", "100.0%", "6.0 MB", "0.250", "2026-12-30 18:12", "2026-12-30 18:15",
     "~/Downloads/Made-up sample Beta", "0000000000000000000000000000000000000002", "", "24.0 MB", "3", "4",
     "", "35.0 kB/s", nullptr, nullptr, "", "0", "1", "12", "3",
     {B_PEERS, 1, 10}, {nullptr, 0, 7}, {B_FILES, 2, 7}},
};
int g_count = static_cast<int>(std::size(g_torrents));

// Ids of g_torrents, or null: the selected row, and the one that the question about removing is about.
Text g_picked = nullptr;
Text g_asked = nullptr;

int find(Text id) {
  for (int i = 0; i < g_count; ++i) {
    if (g_torrents[i].id == id) return i;
  }
  return -1;
}

Torrent* picked() {
  const int at = find(g_picked);
  return at < 0 ? nullptr : &g_torrents[at];
}

bool running(const Torrent& one) { return one.state == State::Running; }
// Has a number in the queue. One that seeds or is paused has a * there.
bool numbered(const Torrent& one) { return one.state == State::Queued || (running(one) && !one.complete); }

Text status(const Torrent& one) {
  switch (one.state) {
    case State::Running: return one.complete ? "seeding" : "downloading";
    case State::Queued: return "queued";
    case State::Paused: return "paused";
    default: return one.complete ? "finished" : "stopped";
  }
}

forge::Value place(const Torrent& one) {
  if (one.state == State::Stopped) return {};
  if (!numbered(one)) return "*";
  return std::to_string(std::count_if(g_torrents, &g_torrents[find(one.id)] + 1, numbered));
}

forge::Value live(const Torrent& one, Text text) { return running(one) ? text : ""; }

forge::Value connected(const Torrent& one, Text now, Text known) {
  return running(one) ? forge::Value(std::string(now) + " (" + known + ")") : forge::Value();
}

forge::Value left(const Torrent& one) {
  return running(one) && !one.complete ? forge::Value("time", {one.left_minutes, one.left_seconds}) : forge::Value();
}

Rows read(const Table& table) {
  Rows rows;
  for (int i = 0; i < table.rows; ++i) {
    const Text* const cells = table.cells + i * table.columns;
    rows.push_back({cells[0], {cells, cells + table.columns}});
  }
  return rows;
}

forge::Value count(bool (*counted)(const Torrent&)) {
  return std::to_string(std::count_if(g_torrents, g_torrents + g_count, counted));
}

// A text of the picked torrent; empty without one.
forge::Value text(Text Torrent::*field) {
  const Torrent* const one = picked();
  return one ? one->*field : "";
}
forge::Value live_text(Text Torrent::*field) {
  const Torrent* const one = picked();
  return one ? live(*one, one->*field) : "";
}
forge::Value known(Text Torrent::*now, Text Torrent::*all) {
  const Torrent* const one = picked();
  return one ? forge::Value("known", {running(*one) ? one->*now : "0", one->*all}) : forge::Value();
}

// After the last one that is not stopped: the end of the queue, or the first place out of it.
void place_last(int at) {
  Torrent* const one = g_torrents + at;
  int others = 0;
  for (int i = 0; i < g_count; ++i) others += i != at && g_torrents[i].state != State::Stopped;
  Torrent* const to = g_torrents + others;
  if (one < to) std::rotate(one, one + 1, to + 1);
  else std::rotate(to, one, one + 1);
}

// The nearest one with a number, in that direction, that the picked one can change places with; or null.
Torrent* neighbour(int step) {
  const int at = find(g_picked);
  if (at < 0 || !numbered(g_torrents[at])) return nullptr;
  for (int i = at + step; i >= 0 && i < g_count; i += step) {
    if (numbered(g_torrents[i])) return &g_torrents[i];
  }
  return nullptr;
}

void move(int step) {
  Torrent* const other = neighbour(step);
  if (other) std::swap(*picked(), *other);
}

}  // namespace

namespace forge_program {

Rows torrents() {
  Rows rows;
  for (int i = 0; i < g_count; ++i) {
    const Torrent& one = g_torrents[i];
    // The columns of List.tsx. The empty ones are the narrow one after the state, and the label.
    rows.push_back({one.id, {
        one.name, place(one), one.size, one.done, status(one), "", connected(one, one.seeds, one.seeds_known),
        connected(one, one.peers, one.peers_known), live(one, one.down), live(one, one.up), left(one), one.uploaded,
        one.ratio, live(one, one.availability), "", one.added, one.completed}});
  }
  return rows;
}

void pickTorrent(const std::string& id) {
  g_picked = nullptr;
  for (int i = 0; i < g_count; ++i) {
    if (id == g_torrents[i].id) g_picked = g_torrents[i].id;
  }
}

Rows trackers() {
  const Torrent* const one = picked();
  if (!one) return {};
  const bool on = running(*one);
  const Text state = on ? "working" : "off";
  const Text cells[] = {
      "[DHT]", state, "", "", "", "",
      "local", state, "", "", "", "",
      "exchange", state, "", "", "", "",
      "https://tracker.example.invalid/announce", state, on ? "27:14" : "", on ? one->seeds_known : "", on ? one->peers_known : "", on ? "12" : "",
  };
  return read({cells, 4, 6});
}

Rows peers() {
  const Torrent* const one = picked();
  return one && running(*one) ? read(one->peer_list) : Rows();
}
Rows pieces() {
  const Torrent* const one = picked();
  return one && running(*one) ? read(one->piece_list) : Rows();
}
Rows files() {
  const Torrent* const one = picked();
  return one ? read(one->file_list) : Rows();
}

bool hasTorrents() { return g_count > 0; }
bool hasPick() { return picked() != nullptr; }
bool hasPeers() {
  const Torrent* const one = picked();
  return one && running(*one) && one->peer_list.rows > 0;
}
bool canStart() {
  const Torrent* const one = picked();
  return one && (one->state == State::Paused || one->state == State::Stopped);
}
bool canPause() {
  const Torrent* const one = picked();
  return one && (one->state == State::Running || one->state == State::Queued);
}
bool canStop() {
  const Torrent* const one = picked();
  return one && one->state != State::Stopped;
}
bool canMoveUp() { return neighbour(-1) != nullptr; }
bool canMoveDown() { return neighbour(1) != nullptr; }

forge::Value countAll() { return std::to_string(g_count); }
forge::Value countDownloading() { return count([](const Torrent& one) { return !one.complete; }); }
forge::Value countCompleted() { return count([](const Torrent& one) { return one.complete; }); }
forge::Value countActive() { return count(running); }
forge::Value countInactive() { return count([](const Torrent& one) { return !running(one); }); }

forge::Value done() { return text(&Torrent::done); }
forge::Value availability() { return live_text(&Torrent::availability); }
forge::Value timeElapsed() {
  const Torrent* const one = picked();
  return one ? forge::Value("time", {one->minutes, one->seconds}) : forge::Value();
}
forge::Value timeLeft() {
  const Torrent* const one = picked();
  return one ? left(*one) : forge::Value();
}
forge::Value downloaded() { return text(&Torrent::downloaded); }
forge::Value uploaded() { return text(&Torrent::uploaded); }
forge::Value discarded() { return picked() ? "0 B" : ""; }
forge::Value downSpeed() { return live_text(&Torrent::down); }
forge::Value upSpeed() { return live_text(&Torrent::up); }
forge::Value connectedSeeds() { return known(&Torrent::seeds, &Torrent::seeds_known); }
forge::Value connectedPeers() { return known(&Torrent::peers, &Torrent::peers_known); }
forge::Value folder() { return text(&Torrent::folder); }
forge::Value totalSize() { return text(&Torrent::size); }
forge::Value identifier() { return text(&Torrent::identifier); }
forge::Value comment() { return text(&Torrent::comment); }

void start() {
  if (!canStart()) return;
  const int at = find(g_picked);
  const bool again = g_torrents[at].state == State::Stopped;
  g_torrents[at].state = State::Running;
  if (again) place_last(at);
}
void pause() {
  if (canPause()) picked()->state = State::Paused;
}
void stop() {
  if (!canStop()) return;
  const int at = find(g_picked);
  g_torrents[at].state = State::Stopped;
  place_last(at);
}
void moveUp() { move(-1); }
void moveDown() { move(1); }

// Before the question opens, or before remove() without one: another row can be picked while it is open.
void askRemove() { g_asked = g_picked; }
void remove() {
  const int at = find(g_asked);
  if (at < 0) return;
  if (g_picked == g_asked) g_picked = nullptr;
  g_asked = nullptr;
  std::rotate(g_torrents + at, g_torrents + at + 1, g_torrents + g_count);
  --g_count;
}

}  // namespace forge_program
