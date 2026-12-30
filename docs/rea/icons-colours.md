# Icons and colours

Measured from the pixels of the reference program at 100% scale, light theme. Sizes are the drawn area. The meaning of each icon is what fTorrent needs; **the drawings of fTorrent are original**, not copies.

## Pattern

- Flat shapes with a solid fill, no outline and no shadow, almost no gradients. Edges are smoothed.
- 16×16 px in the sidebar, the tabs and the list; 18 to 24 px in the toolbar.
- One or two colours per icon. The colour gives the kind of action, the shape gives the action.
- Disabled icons keep the shape and become light grey. Unselected tabs are grey and the selected one is green.

## Palette

| Colour | Use |
|---|---|
| `#00853E` dark green | main colour: add, create, search, completed, selected tab |
| `#86C43F` light green | downloading, progress bar in the list |
| `#3299FF` blue | add from URL, activity |
| `#FF0000` red | remove, stop |
| `#FF9900` orange | pause, feeds |
| `#BD8CBF` lilac | labels |
| `#197B30` green | connection status, working |
| `#86868B` grey | preferences, unselected tabs |
| `#CCCCCC` light grey | inactive torrents |
| `#DFE1DE` light grey | disabled toolbar icons |

## Toolbar

| Action | Shape | Drawn (px) | Colours |
|---|---|---|---|
| Add torrent | sheet with squares and a plus sign | 23×23 | dark green, grey `#A5A5A5`, black plus |
| Add from URL | chain link with a plus sign | 24×24 | blue, black plus |
| Create torrent | sheet with squares and a small gear | 23×23 | dark green, grey, black gear |
| Remove | X | 21×21 | red |
| Start | triangle pointing right | about 18×24 | light green |
| Pause | two vertical bars | 18×20 | orange |
| Stop | octagon | 22×22 | red |
| Move up, move down | arrow heads | | seen only disabled |
| Preferences | gear | 24×24 | grey |
| Search | magnifying glass, handle at the lower left | about 24×24 | dark green |

## Sidebar

| Item | Shape | Drawn (px) | Colours |
|---|---|---|---|
| Find Content | magnifying glass | 16×16 | dark green |
| Torrents | squares with an up and a down arrow | 16×16 | dark green, blue, light green |
| Downloading | down arrow | 16×16 | light green |
| Completed | check mark | 16×13 | dark green |
| Active | two arrows in a circle | 16×16 | blue, light green |
| Inactive | the same two arrows | 16×16 | light grey |
| Labels | tag | 16×16 | lilac |
| Feeds | squares with radio waves | 16×16 | dark green, orange |
| Apps | white symbol on a filled square | 16×16 | dark green |

## Tabs, list and status bar

- Tabs: General (i in a circle), Trackers (arrows meeting in the centre), Peers (person), Pieces (grid of squares), Files (folder), Speed (line graph), Logger (text lines).
- List, icon before the name: downloading, green down arrow `#64B164`; seeding, blue up arrow `#2590F4` with a small green part; paused, two vertical bars `#BF9035`; finished and stopped, check mark `#008163`; error, X `#BF1E35`.
- Status bar: orange triangle `#FF9900` with an exclamation mark just after connecting and without internet; otherwise a green circle with a check mark.

## Bars and graph

| Part | Colour |
|---|---|
| Progress in the list | `#86C440` on white, percentage as text on top; `#3399FF` while seeding, `#FF0000` with an error |
| Overall progress, General tab | `#5050FF` |
| Blocks received, Pieces tab | `#6060FF` |
| Blocks missing, Pieces tab | `#C0C0FF` |
| Speed graph background | `#000040` |
| Speed graph grid | `#20209F`, dashed |
| Download speed | `#00FF00`, with a second dashed line in `#008000` |
| Upload speed | red |
