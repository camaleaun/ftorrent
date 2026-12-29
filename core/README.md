# Torrent core

The part of fTorrent that knows about torrents, with no interface code. Original C++20, written from the public BitTorrent specifications (BEP 3, 12, 27, 47 and 52). Windows 10 or later for now; only `src/hash_win.cpp` depends on the system.

## What it does today

- Reads bencode without recursion, with limits: 16 MiB of input, 100 levels, 1,000,000 items. Repeated or unsorted keys, malformed numbers and extra data are refused.
- Reads v1, v2 and hybrid `.torrent` files, and computes their info hashes with the cryptography of Windows.
- Makes file names safe: refuses `..` and separators; replaces characters Windows does not accept, device names (`CON`, `NUL`...), alternate streams (`file:stream`) and direction marks that disguise an extension.
- Refuses links, two entries that land on the same path, sizes that overflow, and hybrid torrents whose two file lists differ.

## Not done yet

- v2 `piece layers` are not read or verified.
- Only ASCII letters are folded when looking for repeated paths. Whoever creates the files must refuse to overwrite.
- Old torrents with unsorted keys, or with names in an encoding other than UTF-8 (`name.utf-8`), are refused or get `_` in the name.
- Writing files, trackers, peers, DHT, magnet links.

## Build and test

```
cmake -S core -B build -A x64
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
```

Fuzzing (MSVC with AddressSanitizer; run from a Developer PowerShell so that the sanitizer DLL is found):

```
cmake -S core -B build-fuzz -A x64 -DFT_FUZZ=ON
cmake --build build-fuzz --config Release
build-fuzz\Release\fuzz_metainfo.exe corpus core\fuzz\seeds -dict=core\fuzz\metainfo.dict -max_len=4096 -max_total_time=45
```

`corpus` must be an existing folder; new inputs are written there.

## Size

A minimal static window with hashing and HTTPS, unpacked, with and without this core (limit for the whole app: 399,736 bytes):

| | Without | With | Core |
|---|---|---|---|
| x64 | 101,888 | 138,752 | +36,864 |
| arm64 | 105,472 | 135,680 | +30,208 |

The difference includes the parts of the C++ library that the core is the first to use.
