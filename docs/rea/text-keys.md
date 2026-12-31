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

630 texts: 154 with context and 13 with plural. 20 English texts appear more than once, always with a different context. The list, written as a language file, passed the build check of Forge without errors or missing texts.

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
| menu.options.show_sidebar | `Show s&idebar` |  | Show or hide the sidebar |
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
| installer.licence_read | `Please read the licence before you go on.` |  | Under the title of the licence |
| installer.licence_agree | `Choose I accept if you agree with it.` |  | Below the licence |
| installer.where | `Where to install` |  | Title of the page of the folder |
| installer.program_folder | `Program folder` |  | Group of the folder |
| installer.for_everyone | `fTorrent goes to the folder of the programs of this computer, for everyone who uses it.` |  | Windows, while the folder cannot be chosen |
| installer.quick_launch | `Create a Quick Launch shortcut` |  | Box of the page of the folder |
| installer.system_options | `System options` |  | Title of the page of the options |
| installer.windows_options | `Windows options` |  | Group of the firewall |
| installer.firewall | `Allow incoming connections in the Windows firewall (asks for an administrator)` |  | Box of the firewall exception |
| installer.search_files | `Open .btsearch files with fTorrent` |  | Association |
| installer.later | `You can change these options later in the preferences.` |  | Below the options of the system |
| installer.installing | `Installing...` |  | While it installs |
| installer.failed | `fTorrent could not be installed: %s` |  | The value is the reason, in the words of the system |
| installer.still_open | `fTorrent is open. Close it and try again.` |  | The program cannot be replaced while it runs |
| installer.update_question | `Update fTorrent %s to %s?` |  | The values are the installed version and the new one |
| installer.update | `&Update` |  | Button that updates |
| installer.open | `&Open` |  | Button that opens what is installed |
| installer.remove | `&Remove` |  | Button that removes the program |
| installer.already | `fTorrent %s is already installed` |  | The value is the version |
| installer.reinstall | `&Reinstall` |  | Button that installs the same version again |
| installer.remove_question | `Remove fTorrent?` |  | Title before removing |
| installer.downloads_stay | `Your downloads stay where they are.` |  | Before updating or removing |
| installer.delete_settings | `Also delete the settings and the list of torrents` |  | Box before removing, off |
| installer.removed | `fTorrent was removed` |  | Title after removing |
| installer.firewall_stays | `The firewall exception was not removed, because it needs an administrator.` |  | After removing without an administrator |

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

## M02 Menu bar

| Name | English text | Context | Meaning |
|---|---|---|---|
| m02.narrow_toolbar | `&Narrow toolbar` |  | Text of M02, Menu bar |
| m02.compact_sidebar | `&Compact sidebar` |  | Text of M02, Menu bar |
| m02.icons_on_the_tabs | `Icons &on the tabs` |  | Text of M02, Menu bar |
| m02.ftorrent_website | `fTorrent &website` |  | Text of M02, Menu bar |
| m02.languages | `&Languages...` |  | Text of M02, Menu bar |
| m02.do_nothing | `Do nothing` | when done | Text of M02, Menu bar |
| m02.close_ftorrent_after_the_downloads | `Close fTorrent after the downloads` | when done | Text of M02, Menu bar |
| m02.close_ftorrent_after_everything | `Close fTorrent after everything` | when done | Text of M02, Menu bar |
| m02.hibernate_after_the_downloads | `Hibernate after the downloads` | when done | Text of M02, Menu bar |
| m02.hibernate_after_everything | `Hibernate after everything` | when done | Text of M02, Menu bar |
| m02.sleep_after_the_downloads | `Sleep after the downloads` | when done | Text of M02, Menu bar |
| m02.sleep_after_everything | `Sleep after everything` | when done | Text of M02, Menu bar |
| m02.restart_the_computer_after_the | `Restart the computer after the downloads` | when done | Text of M02, Menu bar |
| m02.restart_the_computer_after_everything | `Restart the computer after everything` | when done | Text of M02, Menu bar |
| m02.shut_down_the_computer_after | `Shut down the computer after the downloads` | when done | Text of M02, Menu bar |
| m02.shut_down_the_computer_after_2 | `Shut down the computer after everything` | when done | Text of M02, Menu bar |
| m02.in_one_minute_cancel | `%s in one minute. Cancel?` |  | Text of M02, Menu bar |
| m02.show_search_pane | `Show searc&h pane` |  | Text of M02, Menu bar |
| m02.ftorrent_help | `fTorrent &help` |  | Text of M02, Menu bar |
| m02.frequently_asked_questions | `&Frequently asked questions` |  | Text of M02, Menu bar |
| m02.forums | `Fo&rums` |  | Text of M02, Menu bar |

## M03 Toolbar

| Name | English text | Context | Meaning |
|---|---|---|---|
| m03.search_the_web | `Search the web...` |  | Text of M03, Toolbar |
| m03.choose_the_search_engine | `Choose the search engine` | accessible name | Name for screen readers of M03, Toolbar |

## M05 Torrent list

| Name | English text | Context | Meaning |
|---|---|---|---|
| m05.nothing_here_yet_add_a | `Nothing here yet. Add a torrent file or a magnet link to begin.` |  | Text of M05, Torrent list |
| m05.d_h | `%dd %dh` | time left | Text of M05, Torrent list |
| m05.h_m | `%dh %dm` | time left | Text of M05, Torrent list |
| m05.m_s | `%dm %ds` | time left | Text of M05, Torrent list |

## M06 Torrent context menu

| Name | English text | Context | Meaning |
|---|---|---|---|
| m06.open_the_web_page | `Op&en the web page` |  | Text of M06, Torrent context menu |
| m06.advanced | `Ad&vanced` |  | Text of M06, Torrent context menu |
| m06.clear_the_bans | `Clear the &bans` |  | Text of M06, Torrent context menu |
| m06.clear_the_peers | `Clear the &peers` |  | Text of M06, Torrent context menu |
| m06.change_the_folder | `Change the &folder...` |  | Text of M06, Torrent context menu |
| m06.show_the_floating_transfer_bar | `Show the floating &transfer bar` |  | Text of M06, Torrent context menu |

## M07 General tab

| Name | English text | Context | Meaning |
|---|---|---|---|
| m07.transfer | `Transfer` |  | Text of M07, General tab |
| m07.time_elapsed | `Time elapsed:` |  | Text of M07, General tab |
| m07.time_remaining | `Time remaining:` |  | Text of M07, General tab |
| m07.downloaded | `Downloaded:` |  | Text of M07, General tab |
| m07.download_speed | `Download speed:` |  | Text of M07, General tab |
| m07.uploaded | `Uploaded:` |  | Text of M07, General tab |
| m07.upload_speed | `Upload speed:` |  | Text of M07, General tab |
| m07.discarded | `Discarded:` |  | Text of M07, General tab |
| m07.seeds | `Seeds:` |  | Text of M07, General tab |
| m07.peers | `Peers:` |  | Text of M07, General tab |
| m07.copies_available | `Copies available:` |  | Text of M07, General tab |
| m07.connected_known | `%s connected, %s known` |  | Text of M07, General tab |
| m07.choose_a_torrent_to_see | `Choose a torrent to see its details.` |  | Text of M07, General tab |
| m07.folder | `Folder:` |  | Text of M07, General tab |
| m07.total_size | `Total size:` |  | Text of M07, General tab |
| m07.identifier | `Identifier:` |  | Text of M07, General tab |

## M08 Trackers tab

| Name | English text | Context | Meaning |
|---|---|---|---|
| m08.next_update | `Next update` | column | Column of M08, Trackers tab |
| m08.downloaded | `Downloaded` | column | Column of M08, Trackers tab |
| m08.local_discovery | `[Local discovery]` |  | Text of M08, Trackers tab |
| m08.peer_exchange | `[Peer exchange]` |  | Text of M08, Trackers tab |
| m08.working | `Working` | tracker | Text of M08, Trackers tab |
| m08.updating | `Updating...` | tracker | Text of M08, Trackers tab |
| m08.not_contacted_yet | `Not contacted yet` | tracker | Text of M08, Trackers tab |
| m08.turned_off | `Turned off` | tracker | Text of M08, Trackers tab |
| m08.add_trackers | `Add trackers...` |  | Text of M08, Trackers tab |
| m08.remove_the_tracker | `Remove the tracker` |  | Text of M08, Trackers tab |

## M09 Peers tab

| Name | English text | Context | Meaning |
|---|---|---|---|
| m09.address | `Address` | column | Column of M09, Peers tab |
| m09.program | `Program` | column | Column of M09, Peers tab |
| m09.flags | `Flags` | column | Column of M09, Peers tab |
| m09.requests | `Requests` | column | Column of M09, Peers tab |
| m09.peer_speed | `Peer speed` | column | Column of M09, Peers tab |
| m09.nobody_is_connected_right_now | `Nobody is connected right now.` |  | Text of M09, Peers tab |

## M10 Pieces tab

| Name | English text | Context | Meaning |
|---|---|---|---|
| m10.piece | `Piece` | column | Column of M10, Pieces tab |
| m10.blocks | `Blocks` | column | Column of M10, Pieces tab |
| m10.progress | `Progress` | column | Column of M10, Pieces tab |
| m10.completed | `Completed` | blocks | Text of M10, Pieces tab |
| m10.mode | `Mode` | column | Column of M10, Pieces tab |
| m10.fast | `fast` | mode | Text of M10, Pieces tab |
| m10.slow | `slow` | mode | Text of M10, Pieces tab |

## M11 Files tab

| Name | English text | Context | Meaning |
|---|---|---|---|
| m11.path | `Path` | column | Column of M11, Files tab |
| m11.pieces | `Pieces` | column | Column of M11, Files tab |
| m11.map | `Map` | column | Column of M11, Files tab |
| m11.priority | `Priority` | column | Column of M11, Files tab |
| m11.do_not_download | `Do not download` | priority | Text of M11, Files tab |

## M12 Speed tab

| Name | English text | Context | Meaning |
|---|---|---|---|
| m12.show | `Show:` |  | Text of M12, Speed tab |
| m12.interval | `Interval:` |  | Text of M12, Speed tab |
| m12.download_and_upload | `Download and upload` | graph | Text of M12, Speed tab |
| m12.download | `Download` | graph | Text of M12, Speed tab |
| m12.upload | `Upload` | graph | Text of M12, Speed tab |
| m12.disk | `Disk` | graph | Text of M12, Speed tab |
| m12.data_cap | `Data cap` | graph | Text of M12, Speed tab |
| m12.history | `History` | graph | Text of M12, Speed tab |
| m12.protocol_cost | `Protocol cost` | graph | Text of M12, Speed tab |
| m12.utp_delay | `uTP delay` | graph | Text of M12, Speed tab |
| m12.second | `%d second`<br>plural `%d seconds` |  | Text of M12, Speed tab |
| m12.minute | `%d minute`<br>plural `%d minutes` |  | Text of M12, Speed tab |
| m12.one_square | `One square: %s` |  | Text of M12, Speed tab |
| m12.time_in_steps_of | `Time, in steps of %s` |  | Text of M12, Speed tab |

## M13 Log tab

| Name | English text | Context | Meaning |
|---|---|---|---|
| m13.log_peers | `Log &peers` |  | Text of M13, Log tab |
| m13.log_errors | `Log &errors` |  | Text of M13, Log tab |
| m13.log_details | `Log de&tails` |  | Text of M13, Log tab |
| m13.copy | `&Copy` |  | Text of M13, Log tab |
| m13.save_to_a_file | `&Save to a file...` |  | Text of M13, Log tab |
| m13.clear_the_log | `C&lear the log` |  | Text of M13, Log tab |
| m13.ftorrent_started | `fTorrent %s started` |  | Text of M13, Log tab |
| m13.log_dht_nodes | `Log DHT &nodes` |  | Text of M13, Log tab |
| m13.log_dht_items | `Log DHT &items` |  | Text of M13, Log tab |
| m13.log_memory_use | `Log &memory use` |  | Text of M13, Log tab |

## M14 Status bar

| Name | English text | Context | Meaning |
|---|---|---|---|
| m14.dht_connecting | `DHT: connecting` |  | Text of M14, Status bar |
| m14.dht_node_updating | `DHT: %d node (updating)`<br>plural `DHT: %d nodes (updating)` |  | Text of M14, Status bar |
| m14.use_the_scheduler | `Use the &scheduler` |  | Text of M14, Status bar |
| m14.use_dht | `Use &DHT` |  | Text of M14, Status bar |

## M15 Sidebar menus

| Name | English text | Context | Meaning |
|---|---|---|---|
| m15.update_the_feed | `Update the feed` |  | Text of M15, Sidebar menus |
| m15.turn_off_the_feed | `Turn off the feed` |  | Text of M15, Sidebar menus |
| m15.edit_the_feed | `Edit the feed...` |  | Text of M15, Sidebar menus |
| m15.delete_the_feed | `Delete the feed...` |  | Text of M15, Sidebar menus |
| m15.clear_the_feed_history | `Clear the feed history` |  | Text of M15, Sidebar menus |

## M16 Feeds view

| Name | English text | Context | Meaning |
|---|---|---|---|
| m16.no_feeds_yet_add_one | `No feeds yet. Add one from the File menu.` |  | Text of M16, Feeds view |
| m16.feed | `Feed` | column | Column of M16, Feeds view |
| m16.published | `Published` | column | Column of M16, Feeds view |
| m16.download_this_item | `Download this item` |  | Text of M16, Feeds view |

## M17 Tray and exit

| Name | English text | Context | Meaning |
|---|---|---|---|
| m17.show_ftorrent | `&Show fTorrent` |  | Text of M17, Tray and exit |
| m17.pause_all | `&Pause all` |  | Text of M17, Tray and exit |
| m17.resume_all | `&Resume all` |  | Text of M17, Tray and exit |
| m17.is_complete | `%s is complete` |  | Text of M17, Tray and exit |
| m17.close_ftorrent_the_transfers_stop | `Close fTorrent? The transfers stop until you open it again.` |  | Text of M17, Tray and exit |

## M18 Web search pane

| Name | English text | Context | Meaning |
|---|---|---|---|
| m18.search_the_web | `Search the web` |  | Text of M18, Web search pane |
| m18.the_results_open_in_your | `The results open in your browser.` |  | Text of M18, Web search pane |
| m18.there_is_no_search_engine | `There is no search engine yet. Add one in the preferences.` |  | Text of M18, Web search pane |

## M19 Floating bar

| Name | English text | Context | Meaning |
|---|---|---|---|
| m19.progress_of | `Progress of %s` | accessible name | Name for screen readers of M19, Floating bar |

## P00 Preferences frame

| Name | English text | Context | Meaning |
|---|---|---|---|
| p00.web_access | `Web access` | page | Page of the preferences of P00, Preferences frame |
| p00.playback | `Playback` | page | Page of the preferences of P00, Preferences frame |
| p00.interface_extras | `Interface extras` | page | Page of the preferences of P00, Preferences frame |
| p00.disk_cache | `Disk cache` | page | Page of the preferences of P00, Preferences frame |
| p00.run_a_program | `Run a program` | page | Page of the preferences of P00, Preferences frame |
| p00.type_a_whole_number_from | `Type a whole number from %d to %d.` |  | Text of P00, Preferences frame |

## P01 Preferences General

| Name | English text | Context | Meaning |
|---|---|---|---|
| p01.while_downloading | `While downloading` |  | Text of P01, Preferences General |
| p01.more_languages | `More languages...` |  | Text of P01, Preferences General |
| p01.same_as_the_system | `Same as the system` |  | Text of P01, Preferences General |
| p01.open_torrent_files_with_ftorrent | `Open torrent files with fTorrent` |  | Text of P01, Preferences General |
| p01.open_magnet_links_with_ftorrent | `Open magnet links with fTorrent` |  | Text of P01, Preferences General |
| p01.shortcut_that_hides_ftorrent | `Shortcut that hides fTorrent:` |  | Text of P01, Preferences General |
| p01.ask_for_a_password_to | `Ask for a password to show it again:` |  | Text of P01, Preferences General |
| p01.clear_the_history | `Clear the history...` |  | Text of P01, Preferences General |
| p01.add_to_the_name_of | `Add %s to the name of unfinished files` |  | Text of P01, Preferences General |
| p01.reserve_the_space_on_the | `Reserve the space on the disk first` |  | Text of P01, Preferences General |
| p01.keep_the_computer_awake_during | `Keep the computer awake during transfers` |  | Text of P01, Preferences General |
| p01.send_details_with_the_update | `Send details with the update check: version and system (anonymous)` |  | Text of P01, Preferences General |
| p01.install_ipv6_teredo | `Install IPv6/Teredo` |  | Text of P01, Preferences General |
| p01.ipv6_already_works_on_this | `IPv6 already works on this computer.` |  | Text of P01, Preferences General |

## P02 Preferences Interface

| Name | English text | Context | Meaning |
|---|---|---|---|
| p02.lists_and_questions | `Lists and questions` |  | Text of P02, Preferences Interface |
| p02.tray_icon | `Tray icon` |  | Text of P02, Preferences Interface |
| p02.when_a_torrent_is_added | `When a torrent is added` |  | Text of P02, Preferences Interface |
| p02.double_click | `Double click` |  | Text of P02, Preferences Interface |
| p02.ask_before_removing_torrents | `Ask before removing torrents` |  | Text of P02, Preferences Interface |
| p02.ask_before_removing_trackers | `Ask before removing trackers` |  | Text of P02, Preferences Interface |
| p02.ask_before_closing_ftorrent | `Ask before closing fTorrent` |  | Text of P02, Preferences Interface |
| p02.shade_every_other_row | `Shade every other row` |  | Text of P02, Preferences Interface |
| p02.speed_in_the_window_title | `Speed in the window title` |  | Text of P02, Preferences Interface |
| p02.speed_limits_in_the_status | `Speed limits in the status bar` |  | Text of P02, Preferences Interface |
| p02.more_levels_of_file_priority | `More levels of file priority` |  | Text of P02, Preferences Interface |
| p02.closing_keeps_ftorrent_in_the | `Closing keeps fTorrent in the tray` |  | Text of P02, Preferences Interface |
| p02.minimizing_sends_it_to_the | `Minimizing sends it to the tray` |  | Text of P02, Preferences Interface |
| p02.always_show_the_icon | `Always show the icon` |  | Text of P02, Preferences Interface |
| p02.open_with_a_single_click | `Open with a single click` |  | Text of P02, Preferences Interface |
| p02.show_notifications | `Show notifications` |  | Text of P02, Preferences Interface |
| p02.a_click_always_brings_the | `A click always brings the window to the front` |  | Text of P02, Preferences Interface |
| p02.add_without_starting | `Add without starting` |  | Text of P02, Preferences Interface |
| p02.bring_the_window_to_the | `Bring the window to the front` |  | Text of P02, Preferences Interface |
| p02.show_the_files_before_adding | `Show the files before adding` |  | Text of P02, Preferences Interface |
| p02.while_sharing | `While sharing:` |  | Text of P02, Preferences Interface |
| p02.while_downloading | `While downloading:` |  | Text of P02, Preferences Interface |
| p02.show_the_properties | `Show the properties` | double click | Text of P02, Preferences Interface |
| p02.start_or_stop | `Start or stop` | double click | Text of P02, Preferences Interface |
| p02.open_the_folder | `Open the folder` | double click | Text of P02, Preferences Interface |

## P03 Preferences Folders

| Name | English text | Context | Meaning |
|---|---|---|---|
| p03.downloaded_files | `Downloaded files` |  | Text of P03, Preferences Folders |
| p03.torrent_files | `Torrent files` |  | Text of P03, Preferences Folders |
| p03.save_new_downloads_in | `Save new downloads in:` |  | Text of P03, Preferences Folders |
| p03.move_finished_downloads_to | `Move finished downloads to:` |  | Text of P03, Preferences Folders |
| p03.add_the_label_to_the | `Add the label to the folder` |  | Text of P03, Preferences Folders |
| p03.only_if_they_are_in | `Only if they are in the default folder` |  | Text of P03, Preferences Folders |
| p03.keep_the_torrent_files_in | `Keep the torrent files in:` |  | Text of P03, Preferences Folders |
| p03.move_the_torrent_files_of | `Move the torrent files of finished downloads to:` |  | Text of P03, Preferences Folders |
| p03.add_the_torrents_that_appear | `Add the torrents that appear in:` |  | Text of P03, Preferences Folders |
| p03.delete_them_after_adding | `Delete them after adding` |  | Text of P03, Preferences Folders |
| p03.choose_a_folder | `Choose a folder` | accessible name | Name for screen readers of P03, Preferences Folders |
| p03.this_folder_does_not_exist | `This folder does not exist or cannot be written to.` |  | Text of P03, Preferences Folders |

## P04 Preferences Connection

| Name | English text | Context | Meaning |
|---|---|---|---|
| p04.incoming_connections | `Incoming connections` |  | Text of P04, Preferences Connection |
| p04.proxy | `Proxy` |  | Text of P04, Preferences Connection |
| p04.privacy_with_the_proxy | `Privacy with the proxy` |  | Text of P04, Preferences Connection |
| p04.port | `Port:` |  | Text of P04, Preferences Connection |
| p04.choose_another_port | `Choose another port` |  | Text of P04, Preferences Connection |
| p04.open_the_port_with_upnp | `Open the port with UPnP` |  | Text of P04, Preferences Connection |
| p04.open_the_port_with_nat | `Open the port with NAT-PMP` |  | Text of P04, Preferences Connection |
| p04.use_a_different_port_each | `Use a different port each time` |  | Text of P04, Preferences Connection |
| p04.allow_in_the_windows_firewall | `Allow in the Windows firewall` |  | Text of P04, Preferences Connection |
| p04.type | `Type:` |  | Text of P04, Preferences Connection |
| p04.none | `None` | proxy | Text of P04, Preferences Connection |
| p04.address | `Address:` |  | Text of P04, Preferences Connection |
| p04.sign_in_to_the_proxy | `Sign in to the proxy` |  | Text of P04, Preferences Connection |
| p04.user | `User:` |  | Text of P04, Preferences Connection |
| p04.password | `Password:` |  | Text of P04, Preferences Connection |
| p04.look_up_names_through_the | `Look up names through the proxy` |  | Text of P04, Preferences Connection |
| p04.connect_to_peers_through_the | `Connect to peers through the proxy` |  | Text of P04, Preferences Connection |
| p04.never_look_up_names_on | `Never look up names on this computer` |  | Text of P04, Preferences Connection |
| p04.turn_off_what_could_identify | `Turn off what could identify you` |  | Text of P04, Preferences Connection |
| p04.refuse_connections_that_the_proxy | `Refuse connections that the proxy cannot carry` |  | Text of P04, Preferences Connection |

## P05 Preferences Bandwidth

| Name | English text | Context | Meaning |
|---|---|---|---|
| p05.upload | `Upload` |  | Text of P05, Preferences Bandwidth |
| p05.download | `Download` |  | Text of P05, Preferences Bandwidth |
| p05.what_counts | `What counts` |  | Text of P05, Preferences Bandwidth |
| p05.connections | `Connections` |  | Text of P05, Preferences Bandwidth |
| p05.another_upload_limit_when_nothing | `Another upload limit when nothing is downloading:` |  | Text of P05, Preferences Bandwidth |
| p05.count_the_cost_of_the | `Count the cost of the protocol in the limits` |  | Text of P05, Preferences Bandwidth |
| p05.limit_utp_connections_too | `Limit uTP connections too` |  | Text of P05, Preferences Bandwidth |
| p05.stop_transfers_while_i_use | `Stop transfers while I use the computer` |  | Text of P05, Preferences Bandwidth |
| p05.connections_in_total | `Connections in total:` |  | Text of P05, Preferences Bandwidth |
| p05.connections_for_each_torrent | `Connections for each torrent:` |  | Text of P05, Preferences Bandwidth |
| p05.uploads_at_once_for_each | `Uploads at once for each torrent:` |  | Text of P05, Preferences Bandwidth |
| p05.allow_more_uploads_when_there | `Allow more uploads when there is speed left over` |  | Text of P05, Preferences Bandwidth |

## P06 Preferences BitTorrent

| Name | English text | Context | Meaning |
|---|---|---|---|
| p06.finding_people | `Finding people` |  | Text of P06, Preferences BitTorrent |
| p06.encryption | `Encryption` |  | Text of P06, Preferences BitTorrent |
| p06.use_dht | `Use DHT` |  | Text of P06, Preferences BitTorrent |
| p06.use_dht_in_new_torrents | `Use DHT in new torrents` |  | Text of P06, Preferences BitTorrent |
| p06.find_people_in_the_local | `Find people in the local network` |  | Text of P06, Preferences BitTorrent |
| p06.limit_the_speed_in_the | `Limit the speed in the local network too` |  | Text of P06, Preferences BitTorrent |
| p06.exchange_peers | `Exchange peers` |  | Text of P06, Preferences BitTorrent |
| p06.ask_trackers_for_the_totals | `Ask trackers for the totals` |  | Text of P06, Preferences BitTorrent |
| p06.use_utp | `Use uTP` |  | Text of P06, Preferences BitTorrent |
| p06.use_udp_trackers | `Use UDP trackers` |  | Text of P06, Preferences BitTorrent |
| p06.address_to_tell_the_trackers | `Address to tell the trackers:` |  | Text of P06, Preferences BitTorrent |
| p06.off | `Off` | encryption | Text of P06, Preferences BitTorrent |
| p06.preferred | `Preferred` | encryption | Text of P06, Preferences BitTorrent |
| p06.required | `Required` | encryption | Text of P06, Preferences BitTorrent |
| p06.accept_incoming_connections_without_encryption | `Accept incoming connections without encryption` |  | Text of P06, Preferences BitTorrent |

## P07 Preferences Transfer cap

| Name | English text | Context | Meaning |
|---|---|---|---|
| p07.limit_the_data_in_a | `Limit the data in a period` |  | Text of P07, Preferences Transfer cap |
| p07.limit | `Limit` |  | Text of P07, Preferences Transfer cap |
| p07.used_in_the_period | `Used in the period` |  | Text of P07, Preferences Transfer cap |
| p07.amount | `Amount:` |  | Text of P07, Preferences Transfer cap |
| p07.period | `Period:` |  | Text of P07, Preferences Transfer cap |
| p07.count | `Count:` |  | Text of P07, Preferences Transfer cap |
| p07.uploads | `Uploads` | cap | Text of P07, Preferences Transfer cap |
| p07.downloads | `Downloads` | cap | Text of P07, Preferences Transfer cap |
| p07.both | `Both` | cap | Text of P07, Preferences Transfer cap |
| p07.total | `Total:` |  | Text of P07, Preferences Transfer cap |
| p07.clear_the_count | `Clear the count` |  | Text of P07, Preferences Transfer cap |
| p07.the_data_limit_was_reached | `The data limit was reached. Transfers are stopped.` |  | Text of P07, Preferences Transfer cap |

## P08 Preferences Queue

| Name | English text | Context | Meaning |
|---|---|---|---|
| p08.at_the_same_time | `At the same time` |  | Text of P08, Preferences Queue |
| p08.how_long_to_share | `How long to share` |  | Text of P08, Preferences Queue |
| p08.when_the_goal_is_reached | `When the goal is reached` |  | Text of P08, Preferences Queue |
| p08.active_torrents | `Active torrents:` |  | Text of P08, Preferences Queue |
| p08.active_downloads | `Active downloads:` |  | Text of P08, Preferences Queue |
| p08.minimum_ratio | `Minimum ratio (%):` |  | Text of P08, Preferences Queue |
| p08.minimum_time_minutes | `Minimum time (minutes):` |  | Text of P08, Preferences Queue |
| p08.sharing_comes_before_downloading | `Sharing comes before downloading` |  | Text of P08, Preferences Queue |
| p08.limit_the_upload_to_0 | `Limit the upload to (0: stop):` |  | Text of P08, Preferences Queue |

## P09 Preferences Scheduler

| Name | English text | Context | Meaning |
|---|---|---|---|
| p09.use_the_schedule | `Use the schedule` |  | Text of P09, Preferences Scheduler |
| p09.week | `Week` |  | Text of P09, Preferences Scheduler |
| p09.limited_hours | `Limited hours` |  | Text of P09, Preferences Scheduler |
| p09.full_speed | `Full speed` | schedule | Text of P09, Preferences Scheduler |
| p09.limited | `Limited` | schedule | Text of P09, Preferences Scheduler |
| p09.stopped | `Stopped` | schedule | Text of P09, Preferences Scheduler |
| p09.only_share | `Only share` | schedule | Text of P09, Preferences Scheduler |
| p09.upload_limit_kb_s | `Upload limit (kB/s):` |  | Text of P09, Preferences Scheduler |
| p09.download_limit_kb_s | `Download limit (kB/s):` |  | Text of P09, Preferences Scheduler |
| p09.turn_off_dht_in_the | `Turn off DHT in the stopped hours` |  | Text of P09, Preferences Scheduler |
| p09.mon | `Mon` | day | Text of P09, Preferences Scheduler |
| p09.tue | `Tue` | day | Text of P09, Preferences Scheduler |
| p09.wed | `Wed` | day | Text of P09, Preferences Scheduler |
| p09.thu | `Thu` | day | Text of P09, Preferences Scheduler |
| p09.fri | `Fri` | day | Text of P09, Preferences Scheduler |
| p09.sat | `Sat` | day | Text of P09, Preferences Scheduler |
| p09.sun | `Sun` | day | Text of P09, Preferences Scheduler |
| p09.value | `%s, %s: %s` |  | Text of P09, Preferences Scheduler |

## P10 Preferences Web access

| Name | English text | Context | Meaning |
|---|---|---|---|
| p10.allow_control_from_a_web | `Allow control from a web browser` |  | Text of P10, Preferences Web access |
| p10.sign_in | `Sign in` |  | Text of P10, Preferences Web access |
| p10.access | `Access` |  | Text of P10, Preferences Web access |
| p10.guest_account_only_to_look | `Guest account, only to look:` |  | Text of P10, Preferences Web access |
| p10.use_another_port | `Use another port:` |  | Text of P10, Preferences Web access |
| p10.only_from_these_addresses_separated | `Only from these addresses (separated by commas):` |  | Text of P10, Preferences Web access |
| p10.anyone_on_your_network_can | `Anyone on your network can try to sign in. Do not open this port to the internet.` |  | Text of P10, Preferences Web access |

## P11 Preferences Playback

| Name | English text | Context | Meaning |
|---|---|---|---|
| p11.play_files_from_ftorrent | `Play files from fTorrent` |  | Text of P11, Preferences Playback |
| p11.player | `Player` |  | Text of P11, Preferences Playback |
| p11.use_the_player_of_the | `Use the player of the system` |  | Text of P11, Preferences Playback |
| p11.1_is_the_place_of | `%1 is the place of the file in the command.` |  | Text of P11, Preferences Playback |

## P12 Preferences Advanced

| Name | English text | Context | Meaning |
|---|---|---|---|
| p12.these_options_can_break_ftorrent | `These options can break fTorrent. Change them only if you know what they do.` |  | Text of P12, Preferences Advanced |
| p12.value | `Value` | column | Column of P12, Preferences Advanced |
| p12.value_2 | `Value:` |  | Text of P12, Preferences Advanced |
| p12.on | `On` | option | Text of P12, Preferences Advanced |
| p12.off | `Off` | option | Text of P12, Preferences Advanced |
| p12.back_to_the_default | `Back to the default` |  | Text of P12, Preferences Advanced |
| p12.set | `Set` |  | Text of P12, Preferences Advanced |
| p12.this_option_has_no_effect | `This option has no effect in this version.` |  | Text of P12, Preferences Advanced |

## P13 Preferences Interface extras

| Name | English text | Context | Meaning |
|---|---|---|---|
| p13.speeds_in_the_menus | `Speeds in the menus` |  | Text of P13, Preferences Interface extras |
| p13.labels_that_are_always_there | `Labels that are always there` |  | Text of P13, Preferences Interface extras |
| p13.choose_the_values_separated_by | `Choose the values (separated by commas)` |  | Text of P13, Preferences Interface extras |
| p13.upload | `Upload:` |  | Text of P13, Preferences Interface extras |
| p13.download | `Download:` |  | Text of P13, Preferences Interface extras |
| p13.separated_by | `Separated by \|` |  | Text of P13, Preferences Interface extras |
| p13.search_engines_one_per_line | `Search engines (one per line: name\|address)` |  | Text of P13, Preferences Interface extras |
| p13.line_is_not_a_name | `Line %d is not a name and an https address.` |  | Text of P13, Preferences Interface extras |

## P14 Preferences Disk cache

| Name | English text | Context | Meaning |
|---|---|---|---|
| p14.writing | `Writing` |  | Text of P14, Preferences Disk cache |
| p14.reading | `Reading` |  | Text of P14, Preferences Disk cache |
| p14.the_cache_keeps_data_in | `The cache keeps data in memory so that the disk works less. fTorrent usually decides the size by itself.` |  | Text of P14, Preferences Disk cache |
| p14.choose_the_size_mb | `Choose the size (MB):` |  | Text of P14, Preferences Disk cache |
| p14.give_the_memory_back_when | `Give the memory back when it is not needed` |  | Text of P14, Preferences Disk cache |
| p14.keep_writes_in_the_cache | `Keep writes in the cache` |  | Text of P14, Preferences Disk cache |
| p14.write_waiting_data_every_2 | `Write waiting data every 2 minutes` |  | Text of P14, Preferences Disk cache |
| p14.write_finished_pieces_at_once | `Write finished pieces at once` |  | Text of P14, Preferences Disk cache |
| p14.keep_reads_in_the_cache | `Keep reads in the cache` |  | Text of P14, Preferences Disk cache |
| p14.not_while_the_upload_is | `Not while the upload is slow` |  | Text of P14, Preferences Disk cache |
| p14.drop_old_data | `Drop old data` |  | Text of P14, Preferences Disk cache |
| p14.grow_when_the_cache_is | `Grow when the cache is too small` |  | Text of P14, Preferences Disk cache |
| p14.do_not_use_the_windows | `Do not use the Windows cache for writes` |  | Text of P14, Preferences Disk cache |
| p14.do_not_use_the_windows_2 | `Do not use the Windows cache for reads` |  | Text of P14, Preferences Disk cache |

## P15 Preferences Run a program

| Name | English text | Context | Meaning |
|---|---|---|---|
| p15.when_a_torrent_finishes | `When a torrent finishes:` |  | Text of P15, Preferences Run a program |
| p15.when_a_torrent_changes_state | `When a torrent changes state:` |  | Text of P15, Preferences Run a program |
| p15.you_can_use_these_marks | `You can use these marks in the command:` |  | Text of P15, Preferences Run a program |
| p15.name_of_the_file_if | `name of the file, if there is only one` | run | Text of P15, Preferences Run a program |
| p15.folder_of_the_files | `folder of the files` | run | Text of P15, Preferences Run a program |
| p15.name_of_the_torrent | `name of the torrent` | run | Text of P15, Preferences Run a program |
| p15.state_as_a_number | `state, as a number` | run | Text of P15, Preferences Run a program |
| p15.label | `label` | run | Text of P15, Preferences Run a program |
| p15.tracker | `tracker` | run | Text of P15, Preferences Run a program |
| p15.text_of_the_status | `text of the status` | run | Text of P15, Preferences Run a program |
| p15.identifier_in_hexadecimal | `identifier in hexadecimal` | run | Text of P15, Preferences Run a program |
| p15.the_state_adds_these_numbers | `The state adds these numbers: started 1, checking 2, start after checking 4, checked 8, error 16, paused 32, automatic 64, loaded 128` |  | Text of P15, Preferences Run a program |

## D01 Add torrent

| Name | English text | Context | Meaning |
|---|---|---|---|
| d01.label | `Label:` |  | Text of D01, Add torrent |
| d01.name | `Name:` |  | Text of D01, Add torrent |
| d01.size | `Size:` |  | Text of D01, Add torrent |
| d01.date | `Date:` |  | Text of D01, Add torrent |
| d01.free_on_the_disk | `%s (free on the disk: %s)` |  | Text of D01, Add torrent |
| d01.advanced | `Advanced...` |  | Text of D01, Add torrent |
| d01.do_not_show_this_window | `Do not show this window again` |  | Text of D01, Add torrent |
| d01.there_is_not_enough_space | `There is not enough space on the disk.` |  | Text of D01, Add torrent |
| d01.this_torrent_is_already_in | `This torrent is already in the list.` |  | Text of D01, Add torrent |
| d01.reading_the_magnet_link | `Reading the magnet link...` |  | Text of D01, Add torrent |

## D02 Add from a link

| Name | English text | Context | Meaning |
|---|---|---|---|
| d02.add_from_a_link | `Add from a link` | window title | Window title of D02, Add from a link |
| d02.this_is_not_a_torrent | `This is not a torrent address or a magnet link.` |  | Text of D02, Add from a link |
| d02.the_file_could_not_be | `The file could not be downloaded: %s` |  | Text of D02, Add from a link |
| d02.the_link_does_not_use | `The link does not use HTTPS. Download it anyway?` |  | Text of D02, Add from a link |

## D03 Add and edit a feed

| Name | English text | Context | Meaning |
|---|---|---|---|
| d03.add_a_feed | `Add a feed` | window title | Window title of D03, Add and edit a feed |
| d03.edit_the_feed | `Edit the feed` | window title | Window title of D03, Add and edit a feed |
| d03.feed | `Feed` |  | Text of D03, Add and edit a feed |
| d03.downloads | `Downloads` |  | Text of D03, Add and edit a feed |
| d03.feed_address | `Feed address:` |  | Text of D03, Add and edit a feed |
| d03.name_to_show | `Name to show:` |  | Text of D03, Add and edit a feed |
| d03.let_me_choose_what_to | `Let me choose what to download` |  | Text of D03, Add and edit a feed |
| d03.download_everything_that_appears | `Download everything that appears` |  | Text of D03, Add and edit a feed |
| d03.skip_episodes_i_already_have | `Skip episodes I already have` |  | Text of D03, Add and edit a feed |

## D04 Create torrent

| Name | English text | Context | Meaning |
|---|---|---|---|
| d04.add_a_file | `Add a file...` |  | Text of D04, Create torrent |
| d04.add_a_folder | `Add a folder...` |  | Text of D04, Create torrent |
| d04.files_to_skip | `Files to skip:` |  | Text of D04, Create torrent |
| d04.torrent | `Torrent` |  | Text of D04, Create torrent |
| d04.options | `Options` |  | Text of D04, Create torrent |
| d04.keep_the_order_of_the | `Keep the order of the files` |  | Text of D04, Create torrent |
| d04.creating_the_torrent | `Creating the torrent...` |  | Text of D04, Create torrent |
| d04.the_torrent_could_not_be | `The torrent could not be created: %s` |  | Text of D04, Create torrent |
| d04.stop_creating_the_torrent | `Stop creating the torrent?` |  | Text of D04, Create torrent |

## D05 Feed rules

| Name | English text | Context | Meaning |
|---|---|---|---|
| d05.feed_rules | `Feed rules` | window title | Window title of D05, Feed rules |
| d05.rules | `Rules` | tab | Tab of D05, Feed rules |
| d05.rule | `Rule` |  | Text of D05, Feed rules |
| d05.add | `Add` |  | Text of D05, Feed rules |
| d05.delete | `Delete` |  | Text of D05, Feed rules |
| d05.new_rule | `New rule` |  | Text of D05, Feed rules |
| d05.contains | `Contains:` |  | Text of D05, Feed rules |
| d05.does_not_contain | `Does not contain:` |  | Text of D05, Feed rules |
| d05.save_in | `Save in:` |  | Text of D05, Feed rules |
| d05.feed | `Feed:` |  | Text of D05, Feed rules |
| d05.all | `All` | feeds | Text of D05, Feed rules |
| d05.quality | `Quality:` |  | Text of D05, Feed rules |
| d05.any | `Any` | quality | Text of D05, Feed rules |
| d05.episodes_such_as_1x12_14 | `Episodes, such as 1x12-14:` |  | Text of D05, Feed rules |
| d05.compare_with_the_original_name | `Compare with the original name` |  | Text of D05, Feed rules |
| d05.do_not_start_by_itself | `Do not start by itself` |  | Text of D05, Feed rules |
| d05.put_first_in_the_queue | `Put first in the queue when added` |  | Text of D05, Feed rules |
| d05.skip_repeated_episodes | `Skip repeated episodes` |  | Text of D05, Feed rules |
| d05.wait_between_downloads | `Wait between downloads:` |  | Text of D05, Feed rules |
| d05.none | `None` | wait | Text of D05, Feed rules |
| d05.download_only_once | `Download only once` | wait | Text of D05, Feed rules |
| d05.hour | `%d hour`<br>plural `%d hours` |  | Text of D05, Feed rules |
| d05.week | `%d week`<br>plural `%d weeks` |  | Text of D05, Feed rules |
| d05.month | `%d month`<br>plural `%d months` |  | Text of D05, Feed rules |
| d05.start_again | `Start again` |  | Text of D05, Feed rules |
| d05.label_for_the_new_torrents | `Label for the new torrents:` |  | Text of D05, Feed rules |

## D06 Feed history

| Name | English text | Context | Meaning |
|---|---|---|---|
| d06.history | `History` | tab | Tab of D06, Feed history |
| d06.item | `Item` | column | Column of D06, Feed history |
| d06.downloaded_on | `Downloaded on` | column | Column of D06, Feed history |
| d06.nothing_was_downloaded_by_the | `Nothing was downloaded by the rules yet.` |  | Text of D06, Feed history |

## D07 Speed guide

| Name | English text | Context | Meaning |
|---|---|---|---|
| d07.speed_guide | `Speed guide` | window title | Window title of D07, Speed guide |
| d07.two_steps_to_a_good | `Two steps to a good connection` |  | Text of D07, Speed guide |
| d07.speed | `Speed` |  | Text of D07, Speed guide |
| d07.network | `Network` |  | Text of D07, Speed guide |
| d07.upload_speed_of_your_connection | `Upload speed of your connection:` |  | Text of D07, Speed guide |
| d07.keep_the_current_values | `Keep the current values` |  | Text of D07, Speed guide |
| d07.kbit_s | `%s kbit/s` |  | Text of D07, Speed guide |
| d07.mbit_s | `%s Mbit/s` |  | Text of D07, Speed guide |
| d07.what_ftorrent_will_use | `What fTorrent will use` |  | Text of D07, Speed guide |
| d07.upload_limit | `Upload limit:` |  | Text of D07, Speed guide |
| d07.upload_slots | `Upload slots:` |  | Text of D07, Speed guide |
| d07.port_0_any | `Port (0: any):` |  | Text of D07, Speed guide |
| d07.open_the_port_automatically_recommended | `Open the port automatically (recommended)` |  | Text of D07, Speed guide |
| d07.test_the_port | `Test the port` |  | Text of D07, Speed guide |
| d07.save_and_close | `Save and close` |  | Text of D07, Speed guide |
| d07.the_port_is_open | `The port is open.` |  | Text of D07, Speed guide |
| d07.the_port_is_closed_other | `The port is closed. Other people cannot reach you.` |  | Text of D07, Speed guide |
| d07.test_location | `Test location:` |  | Text of D07, Speed guide |
| d07.the_test_uses_measurement_lab | `The test uses Measurement Lab, a service of other people. It receives your IP address and makes the results public.` |  | Text of D07, Speed guide |
| d07.testing_the_speed | `Testing the speed...` |  | Text of D07, Speed guide |

## D08 Statistics

| Name | English text | Context | Meaning |
|---|---|---|---|
| d08.statistics | `Statistics` | window title | Window title of D08, Statistics |
| d08.transfers | `Transfers` |  | Text of D08, Statistics |
| d08.connections_now | `Connections now` |  | Text of D08, Statistics |
| d08.sent_since_ftorrent_opened | `Sent since fTorrent opened:` |  | Text of D08, Statistics |
| d08.received_since_ftorrent_opened | `Received since fTorrent opened:` |  | Text of D08, Statistics |
| d08.sent_today | `Sent today:` |  | Text of D08, Statistics |
| d08.received_today | `Received today:` |  | Text of D08, Statistics |
| d08.in_the_last_31_days | `In the last 31 days:` |  | Text of D08, Statistics |
| d08.sent_in_total | `Sent in total:` |  | Text of D08, Statistics |
| d08.received_in_total | `Received in total:` |  | Text of D08, Statistics |
| d08.ratio_in_total | `Ratio in total:` |  | Text of D08, Statistics |
| d08.time_open_in_total | `Time open in total:` |  | Text of D08, Statistics |
| d08.torrents_added | `Torrents added:` |  | Text of D08, Statistics |
| d08.times_opened | `Times opened:` |  | Text of D08, Statistics |
| d08.last_opened | `Last opened:` |  | Text of D08, Statistics |
| d08.incoming | `Incoming:` |  | Text of D08, Statistics |
| d08.outgoing | `Outgoing:` |  | Text of D08, Statistics |
| d08.connecting_with_utp | `Connecting with uTP:` |  | Text of D08, Statistics |
| d08.connecting_with_tcp | `Connecting with TCP:` |  | Text of D08, Statistics |
| d08.half_open | `Half open:` |  | Text of D08, Statistics |
| d08.greeting | `Greeting:` |  | Text of D08, Statistics |

## D09 About

| Name | English text | Context | Meaning |
|---|---|---|---|
| d09.about_ftorrent | `About fTorrent` | window title | Window title of D09, About |
| d09.version | `Version %s` |  | Text of D09, About |
| d09.a_small_bittorrent_program_made | `A small BitTorrent program, made with forge.` |  | Text of D09, About |
| d09.free_and_open_source_under | `Free and open source, under the MIT licence.` |  | Text of D09, About |
| d09.website | `Website` |  | Text of D09, About |

## D10 Confirmations

| Name | English text | Context | Meaning |
|---|---|---|---|
| d10.remove | `Remove` | window title | Window title of D10, Confirmations |

## D11 Properties General

| Name | English text | Context | Meaning |
|---|---|---|---|
| d11.properties | `%s: properties` | window title | Window title of D11, Properties General |
| d11.trackers_an_empty_line_between | `Trackers (an empty line between groups)` |  | Text of D11, Properties General |
| d11.limits_for_this_torrent | `Limits for this torrent` |  | Text of D11, Properties General |
| d11.upload_speed_0_default | `Upload speed (0: default):` |  | Text of D11, Properties General |
| d11.download_speed_0_default | `Download speed (0: default):` |  | Text of D11, Properties General |
| d11.uploads_at_once_0_default | `Uploads at once (0: default):` |  | Text of D11, Properties General |
| d11.use_another_goal_for_this | `Use another goal for this torrent` |  | Text of D11, Properties General |
| d11.other_options | `Other options` |  | Text of D11, Properties General |
| d11.first_to_share | `First to share` |  | Text of D11, Properties General |
| d11.advanced | `Advanced` | tab | Tab of D11, Properties General |

## D12 Properties Advanced

| Name | English text | Context | Meaning |
|---|---|---|---|
| d12.web_seeds | `Web seeds` |  | Text of D12, Properties Advanced |
| d12.run_a_program | `Run a program` |  | Text of D12, Properties Advanced |
| d12.when_this_torrent_finishes | `When this torrent finishes:` |  | Text of D12, Properties Advanced |

## D13 New label

| Name | English text | Context | Meaning |
|---|---|---|---|
| d13.new_label | `New label` | window title | Window title of D13, New label |
| d13.name_of_the_label | `Name of the label:` |  | Text of D13, New label |
| d13.there_is_already_a_label | `There is already a label with this name.` |  | Text of D13, New label |

## D14 Messages and system windows

| Name | English text | Context | Meaning |
|---|---|---|---|
| d14.torrent_files | `Torrent files` | file type | Text of D14, Messages and system windows |
| d14.this_file_is_not_a | `This file is not a valid torrent: %s` |  | Text of D14, Messages and system windows |
| d14.the_file_could_not_be | `The file could not be opened: %s` |  | Text of D14, Messages and system windows |
| d14.ftorrent_is_up_to_date | `fTorrent is up to date.` |  | Text of D14, Messages and system windows |
| d14.version_is_available_open_the | `Version %s is available. Open the page to download it?` |  | Text of D14, Messages and system windows |
| d14.the_updates_could_not_be | `The updates could not be checked: %s` |  | Text of D14, Messages and system windows |

## Other texts of the language file

| Name | English text | Context | Meaning |
|---|---|---|---|
| other.torrents | `Torrents` |  | Text of the first run or of the screens built before this list |
| other.language | `Language` |  | Text of the first run or of the screens built before this list |
| other.privacy | `Privacy` |  | Text of the first run or of the screens built before this list |
| other.check_this_every_time_ftorrent | `Check this every time fTorrent opens` |  | Text of the first run or of the screens built before this list |
| other.offer_test_versions_too | `Offer test versions too` |  | Text of the first run or of the screens built before this list |
| other.ftorrent_language | `fTorrent language` |  | Text of the first run or of the screens built before this list |
| other.getting_the_translation | `Getting the translation...` |  | Text of the first run or of the screens built before this list |
| other.try_again | `Try &again` |  | Text of the first run or of the screens built before this list |
| other.continue_in_english | `Continue in &English` |  | Text of the first run or of the screens built before this list |
| other.ftorrent_setup | `fTorrent %s setup` |  | Text of the first run or of the screens built before this list |
| other.leave_the_setup_nothing_was | `Leave the setup? Nothing was installed.` |  | Text of the first run or of the screens built before this list |
| other.finish | `&Finish` |  | Text of the first run or of the screens built before this list |
| other.welcome_to_ftorrent | `Welcome to fTorrent %s` |  | Text of the first run or of the screens built before this list |
| other.leave_now_ftorrent_will_ask | `Leave now? fTorrent will ask again next time.` |  | Text of the first run or of the screens built before this list |
| other.welcome | `Welcome` |  | Text of the first run or of the screens built before this list |
| other.choose_next_to_see_the | `Choose Next to see the options, or Cancel to leave everything as it is.` |  | Text of the first run or of the screens built before this list |
| other.open_without_installing | `&Open without installing` |  | Text of the first run or of the screens built before this list |
| other.ftorrent_is_ready_a_few | `fTorrent %s is ready. A few choices and you can start.` |  | Text of the first run or of the screens built before this list |
| other.ftorrent_is_free | `fTorrent is free` |  | Text of the first run or of the screens built before this list |
| other.a_project_with_open_source | `A project with open source code` |  | Text of the first run or of the screens built before this list |
| other.ftorrent_costs_nothing_if_someone | `fTorrent costs nothing. If someone asked you to pay for it, or if this file came from another site, get it again from the project page.` |  | Text of the first run or of the screens built before this list |
| other.open_the_project_page | `Open the project page` |  | Text of the first run or of the screens built before this list |
| other.system | `System` |  | Text of the first run or of the screens built before this list |
| other.start_with_the_computer | `Start with the computer` |  | Text of the first run or of the screens built before this list |
| other.preferences | `Preferences` | window title | Window title of the first run or of the screens built before this list |
