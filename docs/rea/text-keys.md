# Texts

Every text of fTorrent, where it appears, and what it must say. The texts are written for fTorrent, in every language; they are not copied from the reference program.

## Format

The same as the translations of Forge apps: one UTF-8 file per language, `languages/pt-BR.lang`.

- **Key:** the English text itself. Each line is the English text, a tab and the translation. English is inside the program and has no file.
- **Context:** `@context name` applies to the lines below it, until the next `@context`; alone, it goes back to no context. It separates equal English texts that may need different translations.
- **Plural:** one more column for each plural form of the language. The program chooses the form by the number.
- **Values:** `%s` for text and `%d` for numbers. When a translation needs another order, `%1$s` and `%2$s`.
- `&` marks the letter of the keyboard shortcut, and `\n` a new line.
- A missing translation shows the English text.
- A line that starts with `#` is a comment, so no English text may start with `#`. This is why the queue column is `Queue`.

Example, with columns separated by tabs:

```text
# Buttons
Cancel	Cancelar

@context date
Completed	Concluído em

@context torrents
Completed	Concluídos

@context
%d day	%d dia	%d dias
```

The names in the first column, such as `action.pause`, are only for these documents. They are not in the program or in the language files.

## Numbers

155 texts: 46 with context and 7 with plural. 7 English texts appear more than once, always with a different context. The list, written as a language file, passed the build check of Forge without errors or missing texts.

## Menu bar

| Name | English text | Context | Meaning |
|---|---|---|---|
| menu.file | `&File` |  | Menu with the actions on torrents and exit |
| menu.options | `&Options` |  | Menu with preferences and what is shown |
| menu.help | `&Help` | menu | Menu with help and information |

## File menu

| Name | English text | Context | Meaning |
|---|---|---|---|
| menu.file.add | `&Add torrent...` |  | Add a torrent from a file |
| menu.file.add_choose_folder | `A&dd torrent and choose folder...` |  | Add a torrent from a file and always ask where to save |
| menu.file.add_url | `Add torrent from &link...` |  | Add a torrent from an address or magnet link |
| menu.file.add_feed | `Add &feed...` |  | Add an RSS feed |
| menu.file.create | `&Create torrent...` |  | Create a torrent from files on this computer |
| menu.file.exit | `E&xit` |  | Close the program completely |

## Options menu

| Name | English text | Context | Meaning |
|---|---|---|---|
| menu.options.preferences | `&Preferences...` |  | Open the preferences |
| menu.options.feed_rules | `&Feed rules...` |  | Open the rules that download from feeds |
| menu.options.setup_guide | `&Speed guide...` |  | Open the speed and network guide |
| menu.options.show_toolbar | `Show &toolbar` |  | Show or hide the toolbar |
| menu.options.show_details | `Show &details` |  | Show or hide the detail tabs |
| menu.options.show_status_bar | `Show status &bar` |  | Show or hide the status bar |
| menu.options.show_sidebar | `Show side&bar` |  | Show or hide the sidebar |
| menu.options.auto_shutdown | `When transfers &end` |  | Submenu: what to do when the transfers end |

## Help menu

| Name | English text | Context | Meaning |
|---|---|---|---|
| menu.help.check_updates | `Check for &updates` |  | Look for a new version |
| menu.help.statistics | `&Statistics` |  | Open the totals of transfers |
| menu.help.about | `&About fTorrent` |  | Open name, version and credits |

## Sidebar

| Name | English text | Context | Meaning |
|---|---|---|---|
| sidebar.all | `All` | torrents | All torrents |
| sidebar.downloading | `Downloading` | torrents | Group of torrents still downloading |
| sidebar.completed | `Completed` | torrents | Group of torrents with all the data |
| sidebar.active | `Active` | torrents | Group of torrents transferring now |
| sidebar.inactive | `Inactive` | torrents | Group of torrents not transferring now |
| sidebar.labels | `Labels` |  | Group of labels made by the user |
| sidebar.no_label | `No label` |  | Torrents without a label |
| sidebar.feeds | `Feeds` |  | RSS feeds |

## Torrent list, column header

| Name | English text | Context | Meaning |
|---|---|---|---|
| column.name | `Name` |  | Name of the torrent |
| column.queue | `Queue` | column | Position in the queue |
| column.size | `Size` |  | Size of the chosen files |
| column.done | `Done` | column | Part already downloaded |
| column.status | `Status` |  | What the torrent is doing |
| column.seeds | `Seeds` |  | People with the complete data, connected and known |
| column.peers | `Peers` | column | People still downloading, connected and known |
| column.down_speed | `Down speed` |  | Download speed now |
| column.up_speed | `Up speed` |  | Upload speed now |
| column.eta | `Time left` |  | Time left |
| column.uploaded | `Uploaded` | column | Amount sent |
| column.ratio | `Ratio` |  | Sent divided by received |
| column.availability | `Availability` |  | Complete copies among the connected people |
| column.label | `Label` | column | Label of the torrent |
| column.added | `Added` | date | Date it was added |
| column.completed | `Completed` | date | Date it finished |

## Torrent list, Status column

| Name | English text | Context | Meaning |
|---|---|---|---|
| state.downloading | `Downloading` | state | Receiving data |
| state.seeding | `Seeding` | state | Complete and sending data |
| state.paused | `Paused` | state | Paused by the user, connections kept |
| state.stopped | `Stopped` | state | Stopped before finishing |
| state.finished | `Finished` | state | Complete and stopped |
| state.queued | `Queued` | state | Waiting for its turn |
| state.checking | `Checking %s` | state | Checking the data on the disk; the value is a percentage |
| state.error | `Error: %s` | state | Stopped by a problem; the value is the reason |
| state.error.files_missing | `the downloaded files are missing` |  | Reason inside the error state |

## Torrent context menu

| Name | English text | Context | Meaning |
|---|---|---|---|
| action.open | `&Open` | action | Open the downloaded file |
| action.open_folder | `Open &folder` |  | Open the folder with the files |
| action.copy_magnet | `Copy &magnet link` |  | Copy the magnet link |
| action.start | `&Start` | action | Start the torrent |
| action.force_start | `Start no&w` |  | Start now, ignoring the queue |
| action.pause | `&Pause` | action | Pause the torrent |
| action.stop | `S&top` | action | Stop the torrent |
| action.move_up | `Move &up` |  | Go up in the queue |
| action.move_down | `Move dow&n` |  | Go down in the queue |
| action.label | `&Label` | action | Submenu: choose the label |
| action.new_label | `New label...` |  | Create a label |
| action.priority | `&Bandwidth` |  | Submenu: share of the bandwidth |
| action.priority.high | `&High` | priority | More than the others |
| action.priority.normal | `&Normal` | priority | The same as the others |
| action.priority.low | `&Low` | priority | Less than the others |
| action.limit_down | `&Download limit` |  | Submenu: download limit |
| action.limit_up | `&Upload limit` |  | Submenu: upload limit |
| action.limit.none | `Unlimited` | speed | No limit |
| action.remove | `&Remove` | action | Remove from the list and keep the data |
| action.remove_and | `Remove &and` |  | Submenu: remove and also delete |
| action.remove_torrent | `Delete the &torrent file` |  | Also delete the torrent file |
| action.remove_data | `Delete the &data` |  | Also delete the downloaded data |
| action.remove_all | `Delete the torrent file and &the data` |  | Also delete both |
| action.recheck | `&Check data again` |  | Check the data on the disk again |
| action.update_tracker | `Update trac&ker` |  | Ask the tracker for people again |
| action.properties | `Propert&ies` |  | Open the properties of the torrent |

## Detail tabs

| Name | English text | Context | Meaning |
|---|---|---|---|
| tab.general | `General` | tab | Summary of the transfer |
| tab.trackers | `Trackers` | tab | Sources of people and their state |
| tab.peers | `Peers` | tab | People connected |
| tab.pieces | `Pieces` | tab | Pieces in progress |
| tab.files | `Files` | tab | Files inside the torrent |
| tab.speed | `Speed` | tab | Speed graph |
| tab.log | `Log` | tab | Messages of the program |

## Status bar

| Name | English text | Context | Meaning |
|---|---|---|---|
| status.dht | `DHT: %d node`<br>plural `DHT: %d nodes` |  | Number of nodes of the DHT |
| status.dht_off | `DHT: off` |  | DHT turned off |
| status.down | `D: %s/s T: %s` | download | Download speed and total |
| status.up | `U: %s/s T: %s` | upload | Upload speed and total |
| status.network_ok | `Other people can connect to you` |  | Icon hint: the port is reachable |
| status.network_problem | `Nobody can connect to you yet` |  | Icon hint: the port is not reachable |

## Add torrent window

| Name | English text | Context | Meaning |
|---|---|---|---|
| add.title | `Add %s` | window title | Title; the value is the torrent name |
| add.save_in | `Save in` |  | Where to save |
| add.skip_check | `Do not check existing data` |  | Do not check data that is already there |
| add.start | `Start when added` |  | Start as soon as it is added |
| add.top_of_queue | `Put first in the queue` |  | Put first in the queue |
| add.contents | `Contents` |  | Group with the information and the files |
| add.files_chosen | `%d file chosen`<br>plural `%d files chosen` |  | Number of files chosen to download |
| add.select_all | `All` | files | Button that chooses all files |
| add.select_none | `None` | files | Button that chooses no file |

## Add from link window

| Name | English text | Context | Meaning |
|---|---|---|---|
| add_url.prompt | `Address of the torrent or magnet link:` |  | Asks for the address |

## Create torrent window

| Name | English text | Context | Meaning |
|---|---|---|---|
| create.title | `Create torrent` |  | Window title |
| create.source | `File or folder` |  | File or folder to share |
| create.trackers | `Trackers:` |  | Tracker addresses, one per line, empty line between tiers |
| create.web_seeds | `Web seeds:` |  | Web addresses with the same data |
| create.comment | `Comment:` |  | Free comment |
| create.piece_size | `Piece size:` |  | Size of the pieces |
| create.piece_size.auto | `Automatic` |  | Let the program choose |
| create.pieces | `%d piece`<br>plural `%d pieces` |  | Number of pieces the torrent will have |
| create.private | `Private torrent` |  | Only use the trackers of the torrent |
| create.start_seeding | `Share after creating` |  | Share right after creating |
| create.save | `Create and save...` |  | Create the file and choose where to save it |

## Confirmation messages

| Name | English text | Context | Meaning |
|---|---|---|---|
| remove.confirm | `Remove %d torrent? The downloaded data stays.`<br>plural `Remove %d torrents? The downloaded data stays.` |  | Asks before removing |
| remove.confirm_data | `Delete the data of %d torrent? This cannot be undone.`<br>plural `Delete the data of %d torrents? This cannot be undone.` |  | Asks before deleting the data |
| remove.ask_always | `Always ask` |  | Keep asking |
| trackers.confirm_remove | `Remove %d tracker?`<br>plural `Remove %d trackers?` |  | Asks before removing trackers |

## Preferences, page list

| Name | English text | Context | Meaning |
|---|---|---|---|
| preferences.general | `General` | page | Page: language, Windows and privacy |
| preferences.interface | `Interface` |  | Page: what the interface shows |
| preferences.folders | `Folders` |  | Page: where files are saved |
| preferences.connection | `Connection` |  | Page: port and proxy |
| preferences.bandwidth | `Bandwidth` |  | Page: speed and connection limits |
| preferences.torrent | `BitTorrent` |  | Page: DHT, peer exchange and encryption |
| preferences.transfer_cap | `Transfer cap` |  | Page: limit of data for a period |
| preferences.queue | `Queue` | page | Page: how many at the same time and seeding goal |
| preferences.scheduler | `Scheduler` |  | Page: speed for each hour of the week |
| preferences.advanced | `Advanced` |  | Page: list of advanced options |

## Preferences, pages

| Name | English text | Context | Meaning |
|---|---|---|---|
| preferences.language | `Language:` |  | Choose the language |
| preferences.language.system | `Same as Windows` |  | Use the language of Windows |
| preferences.start_with_system | `Start with Windows` |  | Start with Windows |
| preferences.check_updates | `Check for updates automatically` |  | Look for updates by itself |
| preferences.encryption | `Outgoing encryption:` |  | Encryption of outgoing connections |
| preferences.max_up | `Maximum upload speed (0: no limit):` |  | Zero means no limit |
| preferences.max_down | `Maximum download speed (0: no limit):` |  | Zero means no limit |
| preferences.cap_period | `%d day`<br>plural `%d days` |  | Period of the transfer cap |

## Installer

| Name | English text | Context | Meaning |
|---|---|---|---|
| installer.language | `Please choose your language` |  | Asks for the language |
| installer.welcome | `This will install fTorrent %s.` |  | Says what the installer does; the value is the version |
| installer.licence | `Licence` |  | Shows the licence |
| installer.accept | `I &accept` |  | Button that accepts the licence |
| installer.folder | `Install in:` |  | Folder of the program |
| installer.start_menu | `Add to the Start menu` |  | Create a Start menu entry |
| installer.desktop | `Add a desktop icon` |  | Create a desktop icon |
| installer.associate | `Open torrent files and magnet links with fTorrent` |  | Associations |
| installer.install | `&Install` |  | Button that installs |
| installer.language_failed | `The language could not be downloaded. Try again?` |  | The download failed |

## Buttons shared by the windows

| Name | English text | Context | Meaning |
|---|---|---|---|
| common.ok | `OK` |  | Accept and close |
| common.cancel | `Cancel` |  | Close without changing |
| common.apply | `&Apply` |  | Accept without closing |
| common.close | `Close` |  | Close |
| common.back | `&Back` |  | Previous page |
| common.next | `&Next` |  | Next page |
| common.browse | `Browse...` |  | Choose a file or folder |
| common.help | `&Help` | button | Open the help of this window |
| common.yes | `&Yes` |  | Yes |
| common.no | `&No` |  | No |
