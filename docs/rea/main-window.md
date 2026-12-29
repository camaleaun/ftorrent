# Main window: measured layout

Observed on Windows 11 at 100% scale (96 DPI), right after installing, without torrents and without internet. Positions are in px, relative to the client area, which was 1424×690 px when the program opened. `<name>` stands for the program name.

## Regions

Torrent list view:

| Region | Position (px) | Size (px) |
|---|---|---|
| Sidebar (tree) | 0, 0 | 150×666 |
| Toolbar | 155, 0 | 1097×30 |
| Search field | 1258, 5 | 120×21 |
| Column header | 155, 32 | 1267×24 |
| Torrent list | 153, 30 | 1271×465 |
| Detail tabs | 153, 498 | 1271×169 |
| Status bar | 0, 667 | 1424×23 |

There is a gap of 3 px between the sidebar and the content, and between the list and the tabs. The sidebar goes from the top to the status bar; the toolbar is only above the content.

## Title and menus

Title: `<name> <version>`. Menu bar: File, Options, Help.

| Menu | Items, in order (`—` is a separator) |
|---|---|
| File | Add Torrent... (Ctrl+O), Add Torrent (no default save)... (Ctrl+D), Add Torrent from URL... (Ctrl+U), Add RSS Feed..., —, Create New Torrent... (Ctrl+N), —, Exit |
| Options | Preferences (Ctrl+P), RSS Downloader (Ctrl+R), Setup Guide (Ctrl+G), —, Show Toolbar (F4), Show Detailed Info (F5), Show Status Bar (F6), Show Category List (F7), Show Find Pane (F8), Show Apps Pane (F9), Narrow Toolbar (F11), Compact Category List (F12), —, Icons on Tabs, —, Auto Shutdown |
| Options > Auto Shutdown | Disabled, then Quit, Hibernate, Standby, Reboot and Shutdown, each with "when Downloads Complete" and "when Everything Completes" |
| Help | <name> Help (F1), <name> FAQ, —, <name> Webpage, <name> Forums, —, Check for Updates, Download Translation, —, Show Statistics, —, About <name> |

## Sidebar

Three groups separated by thin lines, each item with an icon and, in parentheses, its count:

1. Find Content (no count)
2. Torrents, with Downloading, Completed, Active, Inactive and Labels below it
3. Feeds, and in its own group New Apps! (no count)

On the first opening "Find Content" is selected and the content area shows a web search page. fTorrent should open on Torrents.

## Toolbar

In order: add torrent, add torrent from URL, | create new torrent, | remove, | start, pause, stop, | move up, move down, | preferences. Without a selected torrent, remove, start, pause, stop and the two moves are disabled. The search field is on the right, with the hint "<Search Here>", a button and a drop-down arrow.

## Torrent list

Columns, in order: Name, #, Size, Done, Status, a narrow column cut to "S", Seeds, Peers, Down Speed, Up Speed, ETA, Uploaded, Ratio, Avail., Label, Added On, Completed On. The Added On column has a light grey background, probably because the list is sorted by it.

## Detail tabs

General, Trackers, Peers, Pieces, Files, Speed, Logger, each with an icon. General is selected and shows bars for Downloaded and Availability, and a "Transfer" block with three columns: Time Elapsed, Downloaded, Download Speed; Remaining, Uploaded, Upload Speed; Wasted, Seeds, Peers. The rest of it needs scrolling.

## Status bar

From left to right: messages, an empty field, the DHT state ("DHT: 0 nodes (Login)"), download ("D: 0.0 kB/s T: 0 B"), upload ("U: 0.0 kB/s T: 268 B") and two small fields for icons.

## Still open

- The window with torrents: states, colours, progress bars and context menus.
- Column widths, the other tabs, and the Feeds view.
- Preferences, 12 pages: General, UI Settings, Directories, Connection, Bandwidth, BitTorrent, Transfer Cap, Queueing, Scheduler, Web UI, Playback, Advanced. Captured, not described yet. Client area: 665×469 px.
- Texts in pt-BR and drawings (`.svg`).
