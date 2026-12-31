// Stands in for the header forge generates from the screens, so the simulation is tested without forge. The types are
// the ones of rows.hpp in forge; the names are all the ones the screens use, and must stay the same as theirs.
#pragma once
#include <string>
#include <utility>
#include <vector>

namespace forge {

struct Value {
  std::string text;
  std::vector<std::string> args;

  Value() = default;
  Value(const char* shown) : text(shown) {}
  Value(std::string shown, std::vector<std::string> with = {}) : text(std::move(shown)), args(std::move(with)) {}
};

struct Row {
  std::string id;
  std::vector<Value> cells;
};

void changed();

}  // namespace forge

namespace forge_program {

std::vector<forge::Row> torrents();
void pickTorrent(const std::string& id);
std::vector<forge::Row> trackers();
std::vector<forge::Row> peers();
std::vector<forge::Row> pieces();
std::vector<forge::Row> files();

bool hasTorrents();
bool hasPick();
bool hasPeers();
bool canStart();
bool canPause();
bool canStop();
bool canMoveUp();
bool canMoveDown();

forge::Value countAll();
forge::Value countDownloading();
forge::Value countCompleted();
forge::Value countActive();
forge::Value countInactive();

forge::Value done();
forge::Value availability();
forge::Value timeElapsed();
forge::Value timeLeft();
forge::Value downloaded();
forge::Value uploaded();
forge::Value discarded();
forge::Value downSpeed();
forge::Value upSpeed();
forge::Value connectedSeeds();
forge::Value connectedPeers();
forge::Value folder();
forge::Value totalSize();
forge::Value identifier();
forge::Value comment();

void start();
void pause();
void stop();
void moveUp();
void moveDown();
void askRemove();
void remove();

}  // namespace forge_program
