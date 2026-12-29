# Main window: measured layout

Observed on Windows 11 at 100% scale (96 DPI), right after installing, without torrents and without internet. Positions are in px, relative to the client area, which was 1424×690 px when the program opened. `<name>` stands for the program name.

Icons and colours: [icons-colours.md](icons-colours.md).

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

## With a torrent downloading

Seen with one Linux image of 3.80 GB, for a few minutes.

- The list shows, for example: Done "35.5%" over the progress bar, Status "Downloading", Seeds "36 (796)" and Peers "2 (303)" as connected and, in parentheses, the total known, Down Speed "11.1 MB/s", ETA "3m 12s", Ratio "0.000", Avail. "36.354". Empty values stay blank. The selected row has a light grey background.
- Sidebar counts change at once: Torrents, Downloading and Active go to 1. Labels goes to 1 too.
- Toolbar: remove, pause and stop become active; start stays disabled.
- Status bar: DHT "146 nodes (Updating)", speed and total for each direction.

| Tab | Content |
|---|---|
| General | Downloaded bar (which pieces are here, with a thin overall bar on top) and percentage; Availability bar and copies available; Transfer block |
| Trackers | Name, Status, Update In, Seeds, Peers, Downloaded. DHT, Local Peer Discovery and Peer Exchange are listed first, in square brackets |
| Peers | IP, Client, Flags, %, Down Speed, Up Speed, Reqs, Uploaded, Downloaded, Peer dl. |
| Pieces | #, Size, # of Blocks, Blocks (bar), Completed, Availability, Mode ("fast", "slow"). Only pieces in progress |
| Files | Path, Size, Done, %, # Pieces, Pieces (bar), Priority |
| Speed | Show and Resolution lists, then the graph with the scale in kB/s, "Grid: 1 minute" and "Time (5 seconds step)" |

### Other states

| State | Status text | # | Toolbar: active buttons |
|---|---|---|---|
| Seeding | Seeding | * | remove, pause, stop |
| Paused | Paused | * | remove, start, pause, stop |
| Stopped after finishing | Finished | empty | remove, start |
| Error, for example a deleted file | Error: and the reason | empty | remove, start |

The Logger tab is a list of lines with date and time in square brackets.

### Context menu of a torrent

While downloading (disabled items in italics):

*Open*, Open Containing Folder, —, Copy Magnet URI, *Open URL in Browser*, —, Force Start, *Start*, Pause, Stop, —, Move Up Queue, Move Down Queue, Label >, —, Bandwidth Allocation >, —, Remove, Remove And >, —, *Force Re-Check*, Advanced >, —, Update Tracker, —, Properties

| Submenu | Items |
|---|---|
| Label | New Label... |
| Bandwidth Allocation | High, Normal (selected), Low, —, Set Download Limit >, Set Upload Limit > |
| Set Download Limit, Set Upload Limit | Unlimited (selected), —, 25, 40, 45, 50, 55, 60, 75, 100, 150, 200, 250, 500, 750 and 1000 kB/s |
| Remove And | Delete .torrent, Delete .torrent + Data, Delete Data |
| Advanced | Reset Bans, Clear Peer List, Set Download Location..., Show Download Bar |
### Column widths

In px, in the order of the columns: torrent list 200, 22, 60, 54, 100, 16, 60, 60, 80, 80, 55, 80, 45, 45, 70, 100, 100. Trackers 240, 100, 100, 60, 60, 75. Peers 130, 120, 50, 50, 80, 80, 50, 80, 80, 60. Pieces 40, 60, 75, 200, 80, 80, 50. Files 300, 60, 60, 60, 65, 120, 60.

### Other menus

| Where (right click) | Items |
|---|---|
| Sidebar, Torrents and Labels | Add Torrent..., Add RSS Feed..., —, then the context menu of a torrent |
| Sidebar, Feeds | Add Torrent..., Add RSS Feed..., —, RSS Downloader, —, Update Feed, Disable Feed, Edit Feed..., Delete Feed, Clear Feed History |
| Status bar, DHT | Enable Scheduler, Enable DHT (checked) |
| Status bar, download and upload | the same list as Set Download Limit |
| Logger | Peer Traffic Logging >, Error Logging >, Verbose Logging >, Clear all logging flags, —, Copy, —, Log to file..., —, Dump DHT Buckets, Dump DHT Tracked, Dump Memory Info, —, Clear Log |

### Lists of the Speed tab

- Show: Upload & Download, Download, Upload, Disk Statistics, Transfer Cap, Transfer History, Network Overhead, uTP delay.
- Resolution: 1 second, 5 seconds, 30 seconds, 5 minutes.
## Still open

- Stopped before finishing, checking, and several torrents at once.
- The Feeds view with content.
- Texts in pt-BR and drawings (`.svg`).
