# Installer: measured layout

Observed on Windows 11 with the reference installer running at 100% scale (96 DPI) and without internet. Sizes are the client area, without the title bar and borders.

## Units

Positions in the window templates use dialog units (DLU). When it opens, the program switches to the font of the system, so windows are larger than the template font suggests: **px = DLU × 1.75 horizontally and × 1.875 vertically**, rounded. This matches the screen captures taken earlier on Windows 7.

## Order

1. Language window
2. Welcome (Back hidden)
3. Warning about sites that charge for the free program
4. Licence (Next becomes "I Agree")
5. Install location
6. Configuration
7. Third-party offers, two pages seen without internet
8. Install (Next becomes "Install", with the administrator shield)

No progress page and no final page appeared: after the administrator password, the wizard closed and the main window opened by itself.

With a folder in the user profile, the installation wrote the program and its settings there, a shortcut on the shared desktop and one in the shared Start menu, an uninstall entry for the whole machine, and the .torrent and magnet entries of the user.
## Language window

Client area: 404×144 px. Title: "Choose Language". On a Portuguese (Brazil) Windows, that language came selected.

| Control | Position (px) | Size (px) | Text |
|---|---|---|---|
| Label | 11, 15 | 389×15 | Please choose your language |
| Language list (drop-down) | 9, 38 | 247×23 | |
| Status, hidden at first | 4, 66 | 396×15 | Downloading translations... |
| Progress bar, hidden at first | 0, 88 | 399×15 | |
| OK (default) | 215, 113 | 88×26 | OK |
| Cancel | 312, 113 | 88×26 | Cancel |

Without internet no error was shown and the wizard opened in English. fTorrent should say that the download failed and offer to try again.

## Wizard frame

Client area: 581×401 px. Every page is shown inside the content area.

| Control | Position (px) | Size (px) |
|---|---|---|
| Header band, white | 0, 0 | 581×68 |
| Title, bold | 12, 11 | 490×19 |
| Subtitle | 18, 32 | 490×30 |
| Icon | 525, 15 | 32×32 |
| Content area | 0, 71 | 581×266 |
| Back | 291, 362 | 88×26 |
| Next (default) | 378, 362 | 88×26 |
| Cancel | 480, 362 | 88×26 |

A thin horizontal line separates the content from the buttons. Back and Next touch each other; Cancel is 14 px to the right of Next.

## Pages

Positions are in px, relative to the client area of the wizard. `<name>` stands for the program name. In the button texts, the letter for the keyboard shortcut is underlined.

### Welcome

- Title: "Welcome to the <name> Setup Wizard". No subtitle.
- Text at 14, 86, size 553×248, three paragraphs: "This wizard will guide you through the installation of <name>.", "Version: <version> (Build <build>)", "Click Next to continue."
- Buttons: Next, Cancel. Back is hidden.

### Warning

- Title: "Warning". Subtitle: who publishes the program.
- Text at 14, 86, size 553×248, one paragraph: some sites charge for the free program or add malicious code to it; download it only from the official site and never pay for it.
- Buttons: Back, Next, Cancel.

### Licence

Title: "License Agreement". Subtitle: "Please review the license terms before installing <name>".

| Control | Position (px) | Size (px) | Text |
|---|---|---|---|
| Intro | 14, 86 | 553×26 | Scroll down to see the rest of the agreement. |
| Licence, read-only, vertical scroll | 14, 120 | 553×174 | |
| Footer | 14, 309 | 553×26 | If you accept the terms of the agreement, click "I Agree" to continue. |

Buttons: Back, I Agree (in place of Next), Cancel. "I Agree" is enabled without scrolling to the end.

### Install location

Title: "Choose Install Location". No subtitle.

| Control | Position (px) | Size (px) | Text | Default |
|---|---|---|---|---|
| Group | 26, 88 | 523×98 | Program Location | |
| Checkbox | 44, 107 | 441×30 | Install <name> in: | on |
| Path field | 44, 146 | 376×23 | | folder of the program in Program Files (x86) |
| Button | 436, 144 | 96×28 | Browse... | |
| Checkbox | 26, 210 | 308×24 | Create Start menu entry | on |
| Checkbox | 26, 230 | 308×26 | Create Quick Launch icon | on |
| Checkbox | 26, 255 | 308×24 | Create Desktop icon | on |

Buttons: Back, Next, Cancel. A path in the user profile is accepted.

### Configuration

Title: "Configuration". Subtitle: "Select <name> configurations (recommended settings are pre-selected)".

| Control | Position (px) | Size (px) | Text | Default |
|---|---|---|---|---|
| Text | 26, 88 | 527×21 | The following options automate the configuration of some additional settings in Windows. | |
| Group | 26, 107 | 523×75 | Additional Settings | |
| Checkbox | 37, 127 | 504×24 | Add an exception for <name> in Windows Firewall | on |
| Checkbox | 37, 148 | 506×26 | Start <name> when Windows starts up | on |

A second group exists but was hidden on Windows 11:

| Control | Position (px) | Size (px) | Text | Default |
|---|---|---|---|---|
| Text | 26, 195 | 527×21 | Select which file types you would like <name> to handle by default. | |
| Group | 26, 214 | 523×98 | File Types | |
| Checkbox | 37, 234 | 504×24 | .torrent (BitTorrent files) | on |
| Checkbox | 37, 255 | 502×26 | Magnet URIs | on |
| Checkbox | 37, 279 | 506×24 | .btsearch (BitTorrent Search Engine files) | on |

Buttons: Back, Next, Cancel.

### Third-party offers

Two pages, a film and a browser toolbar, with every checkbox on by default, including a change of the browser home page and search provider. fTorrent has no offers, so the layout is left out on purpose.

### Install

The last button before installing is "Install", with the administrator shield. The shield was there even with a folder in the user profile and every offer declined.

## Suggested differences for fTorrent

- No offers.
- Changes to Windows (firewall, start with Windows) start off.
- Installing only for the current user does not ask for an administrator.

## Still open

- What an installation in Program Files writes, and the uninstaller.
- Texts in pt-BR: they come with the language pack, which needs internet.
- Drawings (`.svg`).
