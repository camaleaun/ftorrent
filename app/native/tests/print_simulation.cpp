// Does what its arguments say ("pick:a", "start"), then prints as JSON all that the simulation gives the screens.
// forge::changed() is not defined on purpose: nothing here changes by itself, so a call to it does not link.
#include <cstdio>
#include <cstring>

#include "forge_program.hpp"

namespace fp = forge_program;

namespace {

struct Action { const char* name; void (*run)(); };
const Action ACTIONS[] = {
    {"start", fp::start}, {"pause", fp::pause}, {"stop", fp::stop}, {"moveUp", fp::moveUp},
    {"moveDown", fp::moveDown}, {"askRemove", fp::askRemove}, {"remove", fp::remove},
};
struct List { const char* name; std::vector<forge::Row> (*read)(); };
const List LISTS[] = {
    {"torrents", fp::torrents}, {"trackers", fp::trackers}, {"peers", fp::peers}, {"pieces", fp::pieces}, {"files", fp::files},
};
struct Flag { const char* name; bool (*read)(); };
const Flag FLAGS[] = {
    {"hasTorrents", fp::hasTorrents}, {"hasPick", fp::hasPick}, {"hasPeers", fp::hasPeers}, {"canStart", fp::canStart},
    {"canPause", fp::canPause}, {"canStop", fp::canStop}, {"canMoveUp", fp::canMoveUp}, {"canMoveDown", fp::canMoveDown},
};
struct Text { const char* name; forge::Value (*read)(); };
const Text TEXTS[] = {
    {"countAll", fp::countAll}, {"countDownloading", fp::countDownloading}, {"countCompleted", fp::countCompleted},
    {"countActive", fp::countActive}, {"countInactive", fp::countInactive}, {"done", fp::done},
    {"availability", fp::availability}, {"timeElapsed", fp::timeElapsed}, {"timeLeft", fp::timeLeft},
    {"downloaded", fp::downloaded}, {"uploaded", fp::uploaded}, {"discarded", fp::discarded},
    {"downSpeed", fp::downSpeed}, {"upSpeed", fp::upSpeed}, {"connectedSeeds", fp::connectedSeeds},
    {"connectedPeers", fp::connectedPeers}, {"folder", fp::folder}, {"totalSize", fp::totalSize},
    {"identifier", fp::identifier}, {"comment", fp::comment},
};

// The invented texts have nothing to escape. A value with arguments is "key(first,second)".
void print(const forge::Value& value) {
  std::printf("\"%s", value.text.c_str());
  for (std::size_t i = 0; i < value.args.size(); ++i) std::printf("%s%s", i ? "," : "(", value.args[i].c_str());
  std::printf(value.args.empty() ? "\"" : ")\"");
}

}  // namespace

int main(int argc, char** argv) {
  for (int i = 1; i < argc; ++i) {
    bool known = std::strncmp(argv[i], "pick:", 5) == 0;
    if (known) fp::pickTorrent(argv[i] + 5);
    for (const Action& action : ACTIONS) {
      if (std::strcmp(argv[i], action.name) != 0) continue;
      action.run();
      known = true;
    }
    if (!known) return 2;
  }
  std::printf("{");
  for (const List& list : LISTS) {
    std::printf("\"%s\": [", list.name);
    const std::vector<forge::Row> rows = list.read();
    for (std::size_t i = 0; i < rows.size(); ++i) {
      std::printf("%s{\"id\": \"%s\", \"cells\": [", i ? ", " : "", rows[i].id.c_str());
      for (std::size_t j = 0; j < rows[i].cells.size(); ++j) {
        if (j) std::printf(", ");
        print(rows[i].cells[j]);
      }
      std::printf("]}");
    }
    std::printf("], ");
  }
  for (const Flag& flag : FLAGS) std::printf("\"%s\": %s, ", flag.name, flag.read() ? "true" : "false");
  for (const Text& text : TEXTS) {
    std::printf("%s\"%s\": ", &text == TEXTS ? "" : ", ", text.name);
    print(text.read());
  }
  std::printf("}\n");
}
