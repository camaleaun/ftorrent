# Screen analysis (REA)

One file per screen, each with: measured size (px at 100% scale), controls, texts (en and pt-BR), states, flow, and a drawing (`.svg`).

Measurement methods:

- The reference program running at 100% scale: positions and sizes read from its windows. Preferred when available.
- Screen captures of a Windows 7 desktop: the scale is calibrated with standard Windows 7 metrics (default push button about 85×24 px, taskbar 40 px), so values are accurate to about ±5 px.

Status: in progress.

| Screen | File | State |
|---|---|---|
| Installer | [installer.md](installer.md) | described; drawings and pt-BR texts missing |
| Main window | [main-window.md](main-window.md) | described empty and while downloading |
| Texts | [text-keys.md](text-keys.md) | 155 texts, with place, context and plural |
| Icons and colours | [icons-colours.md](icons-colours.md) | described; other states missing |
| Preferences | [preferences.md](preferences.md) | 12 pages and 3 subpages described |
| Other windows | [dialogs.md](dialogs.md) | 10 described |

## Size requirement

fTorrent must be as light as the reference 2.2.1 client. Working target: the file a person downloads and runs is at most **399,736 bytes**, the size of the reference file as distributed. That file is packed; it is 913,272 bytes unpacked. Staying under the target without packing is recommended, not required.

## Security requirement

The torrent part must be modern and secure, with no known holes. This may add some size, but as little as possible.

Proposed baseline, still to be reviewed:

- Limit nesting depth, lengths and memory in every parser (bencode, peer messages, metadata).
- Reject file paths that leave the download folder (`..`, absolute paths, reserved names).
- Support v2 torrents (SHA-256) next to v1 (SHA-1).
- Limit replies to unverified UDP senders (DHT, uTP) so the client cannot be used to amplify attacks.
- HTTPS only for updates and language packs, with signature or hash checks. No third-party offers, no local web interface by default.
- Use the cryptography of the operating system instead of bundling a library. Measured on Windows with a minimal window: SHA-256, random numbers and HTTPS add 512 bytes on x64 (101,376 to 101,888) and 1,024 on arm64 (104,448 to 105,472).
- Keep compiler protections on (CFG, ASLR, DEP) and fuzz the parsers in CI.
