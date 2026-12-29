# Text keys

Every text of fTorrent has a key. This page lists the keys and what each one must say. The texts, in every language, are written for fTorrent from this page; they are not copied from the reference program.

## Proposed format

One UTF-8 file per language, such as `en.txt` and `pt-BR.txt`, with one `key = text` per line:

- A missing key falls back to English, so an incomplete translation still works.
- Values that change go in names, such as `{name}`, and not in positions, so each language can choose the order.
- `&` marks the letter of the keyboard shortcut and `\n` a new line.
- A text file is data: it never runs code, and unknown keys and names are ignored.
- A test checks that each language has only known keys and the same names in braces.

English and pt-BR come first. The first list covers what was described so far; it will grow with the interface.

## Menu

| Key | Meaning |
|---|---|
| `menu.file` | Menu with the actions on torrents and exit |
| `menu.options` | Menu with preferences and what is shown |
| `menu.help` | Menu with help and information |
| `menu.file.add` | Add a torrent from a file |
| `menu.file.add_choose_folder` | Add a torrent from a file and always ask where to save |
| `menu.file.add_url` | Add a torrent from an address or magnet link |
| `menu.file.add_feed` | Add an RSS feed |
| `menu.file.create` | Create a torrent from files on this computer |
| `menu.file.exit` | Close the program completely |
| `menu.options.preferences` | Open the preferences |
| `menu.options.feed_rules` | Open the rules that download from feeds |
| `menu.options.setup_guide` | Open the speed and network guide |
| `menu.options.show_toolbar` | Show or hide the toolbar |
| `menu.options.show_details` | Show or hide the detail tabs |
| `menu.options.show_status_bar` | Show or hide the status bar |
| `menu.options.show_sidebar` | Show or hide the sidebar |
| `menu.options.auto_shutdown` | Submenu: what to do when the transfers end |
| `menu.help.check_updates` | Look for a new version |
| `menu.help.statistics` | Open the totals of transfers |
| `menu.help.about` | Open name, version and credits |

## Sidebar

| Key | Meaning |
|---|---|
| `sidebar.all` | All torrents |
| `sidebar.downloading` | Torrents still downloading |
| `sidebar.completed` | Torrents with all the data |
| `sidebar.active` | Torrents transferring now |
| `sidebar.inactive` | Torrents not transferring now |
| `sidebar.labels` | Group of labels made by the user |
| `sidebar.no_label` | Torrents without a label |
| `sidebar.feeds` | RSS feeds |

## Column

| Key | Meaning |
|---|---|
| `column.name` | Name of the torrent |
| `column.queue` | Position in the queue |
| `column.size` | Size of the chosen files |
| `column.done` | Part already downloaded |
| `column.status` | What the torrent is doing |
| `column.seeds` | People with the complete data, connected and known |
| `column.peers` | People still downloading, connected and known |
| `column.down_speed` | Download speed now |
| `column.up_speed` | Upload speed now |
| `column.eta` | Time left |
| `column.uploaded` | Amount sent |
| `column.ratio` | Sent divided by received |
| `column.availability` | Complete copies among the connected people |
| `column.label` | Label of the torrent |
| `column.added` | Date it was added |
| `column.completed` | Date it finished |

## State

| Key | Meaning |
|---|---|
| `state.downloading` | Receiving data |
| `state.seeding` | Complete and sending data |
| `state.paused` | Paused by the user, connections kept |
| `state.stopped` | Stopped before finishing |
| `state.finished` | Complete and stopped |
| `state.queued` | Waiting for its turn |
| `state.checking` | Checking the data on the disk; includes a percentage |
| `state.error` | Stopped by a problem; includes the reason |
| `state.error.files_missing` | Reason: the downloaded files are no longer there |

## Action

| Key | Meaning |
|---|---|
| `action.open` | Open the downloaded file |
| `action.open_folder` | Open the folder with the files |
| `action.copy_magnet` | Copy the magnet link |
| `action.start` | Start the torrent |
| `action.force_start` | Start now, ignoring the queue |
| `action.pause` | Pause the torrent |
| `action.stop` | Stop the torrent |
| `action.move_up` | Go up in the queue |
| `action.move_down` | Go down in the queue |
| `action.new_label` | Create a label |
| `action.priority` | Submenu: share of the bandwidth |
| `action.priority.high` | More than the others |
| `action.priority.normal` | The same as the others |
| `action.priority.low` | Less than the others |
| `action.limit_down` | Submenu: download limit |
| `action.limit_up` | Submenu: upload limit |
| `action.limit.none` | No limit |
| `action.remove` | Remove from the list and keep the data |
| `action.remove_and` | Submenu: remove and also delete |
| `action.remove_torrent` | Also delete the torrent file |
| `action.remove_data` | Also delete the downloaded data |
| `action.remove_all` | Also delete the torrent file and the data |
| `action.recheck` | Check the data on the disk again |
| `action.update_tracker` | Ask the tracker for people again |
| `action.properties` | Open the properties of the torrent |

## Tab

| Key | Meaning |
|---|---|
| `tab.general` | Summary of the transfer |
| `tab.trackers` | Sources of people and their state |
| `tab.peers` | People connected |
| `tab.pieces` | Pieces in progress |
| `tab.files` | Files inside the torrent |
| `tab.speed` | Speed graph |
| `tab.log` | Messages of the program |

## Status

| Key | Meaning |
|---|---|
| `status.dht` | DHT state; includes the number of nodes |
| `status.down` | Download speed and total |
| `status.up` | Upload speed and total |
| `status.network_ok` | Icon hint: other people can connect |
| `status.network_problem` | Icon hint: nobody can connect yet |

## Add

| Key | Meaning |
|---|---|
| `add.title` | Window title; includes the torrent name |
| `add.save_in` | Where to save |
| `add.skip_check` | Do not check data that is already there |
| `add.start` | Start as soon as it is added |
| `add.top_of_queue` | Put first in the queue |
| `add.contents` | Group with the information and the files |
| `add.select_all` | Choose all files |
| `add.select_none` | Choose no file |
| `add_url.prompt` | Asks for the address of the torrent |

## Create

| Key | Meaning |
|---|---|
| `create.title` | Window title |
| `create.source` | File or folder to share |
| `create.trackers` | Tracker addresses, one per line, empty line between tiers |
| `create.web_seeds` | Web addresses with the same data |
| `create.comment` | Free comment |
| `create.piece_size` | Size of the pieces |
| `create.piece_size.auto` | Let the program choose |
| `create.private` | Only use the trackers of the torrent |
| `create.start_seeding` | Share right after creating |
| `create.save` | Create the file and choose where to save it |

## Remove

| Key | Meaning |
|---|---|
| `remove.confirm` | Asks before removing; says that the data stays |
| `remove.confirm_data` | Asks before deleting the data; says that it cannot be undone |
| `remove.ask_always` | Keep asking |

## Preferences

| Key | Meaning |
|---|---|
| `preferences.general` | Page: language, Windows and privacy |
| `preferences.interface` | Page: what the interface shows |
| `preferences.folders` | Page: where files are saved |
| `preferences.connection` | Page: port and proxy |
| `preferences.bandwidth` | Page: speed and connection limits |
| `preferences.torrent` | Page: DHT, peer exchange and encryption |
| `preferences.transfer_cap` | Page: limit of data for a period |
| `preferences.queue` | Page: how many at the same time and seeding goal |
| `preferences.scheduler` | Page: speed for each hour of the week |
| `preferences.advanced` | Page: list of advanced options |
| `preferences.language` | Choose the language |
| `preferences.language.system` | Use the language of Windows |
| `preferences.start_with_system` | Start with Windows |
| `preferences.check_updates` | Look for updates by itself |
| `preferences.encryption` | Encryption of outgoing connections |
| `preferences.max_up` | Highest upload speed; zero means no limit |
| `preferences.max_down` | Highest download speed; zero means no limit |

## Installer

| Key | Meaning |
|---|---|
| `installer.language` | Asks for the language |
| `installer.welcome` | Says what the installer does, with the version |
| `installer.licence` | Shows the licence |
| `installer.accept` | Button that accepts the licence |
| `installer.folder` | Folder of the program |
| `installer.start_menu` | Create a Start menu entry |
| `installer.desktop` | Create a desktop icon |
| `installer.associate` | Open torrent files and magnet links with the program |
| `installer.install` | Button that installs |
| `installer.language_failed` | The language could not be downloaded; offers to try again |

## Common

| Key | Meaning |
|---|---|
| `common.ok` | Accept and close |
| `common.cancel` | Close without changing |
| `common.apply` | Accept without closing |
| `common.close` | Close |
| `common.back` | Previous page |
| `common.next` | Next page |
| `common.browse` | Choose a file or folder |
| `common.yes` | Yes |
| `common.no` | No |
