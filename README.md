# fTorrent

<img src="assets/ftorrent-icon-512.png" alt="fTorrent icon: a green disc in a white ring with a white f" width="128">

A small native BitTorrent-style client, built with [forge](https://github.com/camaleaun/forge) — a proof of concept for what forge can do beyond a hello world: a multi-screen installer, a classic desktop window (menu bar, toolbar, tree, table, tabs, status bar) and a very small binary.

**Status: work in progress.** Nothing is released yet.

## What this is

- The interface and the installer of fTorrent are modelled on the classic **2.2.1** generation of desktop torrent clients, studied through a written analysis with measurements and drawings (see [`docs/rea/`](docs/rea/)). The fTorrent version is therefore always **2.2.1** (pre-releases are `2.2.1-rc.N`).
- Everything here is original: our own name, icon, texts and drawings. No assets, logos or licence texts of other products are used or redistributed.
- The app is interface-first: the goal is to prove the toolkit (windows, screens, installer actions, size), not to ship a full BitTorrent engine.

## Translations

English is built in. The other languages are written for fTorrent, from the list of texts in [`docs/rea/text-keys.md`](docs/rea/text-keys.md), in the same `.lang` format as Forge apps. The list has 155 texts so far and grows with the interface.

**Portuguese (Brazil) is written** ([`languages/pt-BR.lang`](languages/pt-BR.lang)) and passes the build check of Forge; it was not seen on screen yet, because the app does not exist. The others are missing. The order below is a proposal:

| Priority | Language | Tag | Translated | Plural rule in Forge |
|---|---|---|---|---|
| 1 | Portuguese (Brazil) | `pt-BR` | 155 of 155 | ready |
| 2 | Spanish | `es` | 0 of 155 | ready |
| 3 | French | `fr` | 0 of 155 | ready |
| 4 | German | `de` | 0 of 155 | ready |
| 5 | Italian | `it` | 0 of 155 | ready |
| 6 | Polish | `pl` | 0 of 155 | ready |
| 7 | Russian | `ru` | 0 of 155 | ready |
| 8 | Turkish | `tr` | 0 of 155 | to check |
| 9 | Chinese (Simplified) | `zh-CN` | 0 of 155 | ready |
| 10 | Chinese (Traditional) | `zh-TW` | 0 of 155 | ready |
| 11 | Japanese | `ja` | 0 of 155 | ready |
| 12 | Korean | `ko` | 0 of 155 | ready |
| 13 | Indonesian | `id` | 0 of 155 | to add |
| 14 | Vietnamese | `vi` | 0 of 155 | to add |
| 15 | Portuguese (Portugal) | `pt-PT` | 0 of 155 | to add |
| 16 | Arabic | `ar` | 0 of 155 | ready |
| 17 | Ukrainian | `uk` | 0 of 155 | to add |
| 18 | Dutch | `nl` | 0 of 155 | ready |
| 19 | Czech | `cs` | 0 of 155 | ready |
| 20 | Romanian | `ro` | 0 of 155 | to add |
| 21 | Hungarian | `hu` | 0 of 155 | ready |
| 22 | Greek | `el` | 0 of 155 | ready |
| 23 | Swedish | `sv` | 0 of 155 | ready |

Later, without an order: Armenian, Basque, Belarusian, Bosnian, Bulgarian, Catalan, Croatian, Danish, Estonian, Finnish, Galician, Hebrew, Irish, Kabyle, Kurdish (Sorani), Latvian, Lithuanian, Nepali, Norwegian (Bokmål and Nynorsk), Persian, Serbian, Sinhala, Slovak, Slovenian, Tatar, Thai, Uzbek and Welsh.

- **Plural rule:** *to add* means that Forge would use the English rule, which is wrong for that language.
- **Arabic, Hebrew, Persian and Kurdish (Sorani)** are written from right to left, so the windows also need a mirrored layout.
- Texts can be longer than in English: every window must be checked in each language.

## Layout

| Folder | Content |
|---|---|
| `docs/rea/` | Screen-by-screen analysis: measured sizes, controls, texts, states, flows, and drawings (SVG) |
| `assets/` | Our icon (SVG, Liquid Glass layers) and other original artwork |
| `languages/` | Our translations, one `.lang` file per language |
| `core/` | The torrent core in C++, without interface: reading `.torrent` files, with tests and a fuzzer |
| `app/` | The forge app: installer and main window |

## License

MIT, see [LICENSE](LICENSE).
