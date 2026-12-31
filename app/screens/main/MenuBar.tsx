// M02, the menu bar (docs/rea/main-window.md, Title and menus), without the apps pane.
import { __, _x, choice, is, state } from 'forge';
import {
  details, off, openAbout, openAddLink, openAddTorrent, openCreateTorrent, openFeed, openFeedRules, openMessages,
  openPreferences, openQuit, openSpeedGuide, openStatistics, searchRow, sidebar, statusBar, toolbar,
} from './view.ts';

// Nothing uses these yet, so their items are off.
const narrow = state(false, { save: 'narrowToolbar' });
const compact = state(false, { save: 'compactSidebar' });
const tabIcons = state(true, { save: 'tabIcons' });
// Not saved: shutting down the computer is asked for each time.
const whenDone = choice('nothing');

const whenDoneItems = [
  ['nothing', _x('Do nothing', 'when done')],
  ['quitDownloads', _x('Close fTorrent after the downloads', 'when done')],
  ['quitAll', _x('Close fTorrent after everything', 'when done')],
  ['hibernateDownloads', _x('Hibernate after the downloads', 'when done')],
  ['hibernateAll', _x('Hibernate after everything', 'when done')],
  ['sleepDownloads', _x('Sleep after the downloads', 'when done')],
  ['sleepAll', _x('Sleep after everything', 'when done')],
  ['restartDownloads', _x('Restart the computer after the downloads', 'when done')],
  ['restartAll', _x('Restart the computer after everything', 'when done')],
  ['shutdownDownloads', _x('Shut down the computer after the downloads', 'when done')],
  ['shutdownAll', _x('Shut down the computer after everything', 'when done')],
];

export default function MenuBar() {
  return (
    <menubar>
      <menu title={__('&File')}>
        <item shortcut="Ctrl+O" onClick={openAddTorrent}>{__('&Add torrent...')}</item>
        <item shortcut="Ctrl+D" onClick={openAddTorrent}>{__('A&dd torrent and choose folder...')}</item>
        <item shortcut="Ctrl+U" onClick={openAddLink}>{__('Add torrent from &link...')}</item>
        <item onClick={openFeed}>{__('Add &feed...')}</item>
        <separator />
        <item shortcut="Ctrl+N" onClick={openCreateTorrent}>{__('&Create torrent...')}</item>
        <separator />
        <item role="quit" onClick={openQuit}>{__('E&xit')}</item>
      </menu>
      <menu title={__('&Options')}>
        <item role="preferences" shortcut="Ctrl+P" onClick={openPreferences}>{__('&Preferences...')}</item>
        <item shortcut="Ctrl+R" onClick={openFeedRules}>{__('&Feed rules...')}</item>
        <item shortcut="Ctrl+G" onClick={openSpeedGuide}>{__('&Speed guide...')}</item>
        <separator />
        <item shortcut="F4" checked={toolbar}>{__('Show &toolbar')}</item>
        <item shortcut="F5" checked={details}>{__('Show &details')}</item>
        <item shortcut="F6" checked={statusBar}>{__('Show status &bar')}</item>
        <item shortcut="F7" checked={sidebar}>{__('Show s&idebar')}</item>
        <item shortcut="F8" checked={searchRow}>{__('Show searc&h pane')}</item>
        <item shortcut="F11" enabled={off} checked={narrow}>{__('&Narrow toolbar')}</item>
        <item shortcut="F12" enabled={off} checked={compact}>{__('&Compact sidebar')}</item>
        <separator />
        <item enabled={off} checked={tabIcons}>{__('Icons &on the tabs')}</item>
        <separator />
        <menu title={__('When transfers &end')}>
          {whenDoneItems.map(([value, text]) => <item enabled={off} checked={is(whenDone, value)}>{text}</item>)}
        </menu>
      </menu>
      <menu title={_x('&Help', 'menu')}>
        <item shortcut="F1" href="https://github.com/camaleaun/ftorrent#readme">{__('fTorrent &help')}</item>
        <item href="https://github.com/camaleaun/ftorrent/wiki/FAQ">{__('&Frequently asked questions')}</item>
        <separator />
        <item href="https://github.com/camaleaun/ftorrent">{__('fTorrent &website')}</item>
        <item href="https://github.com/camaleaun/ftorrent/issues">{__('Fo&rums')}</item>
        <separator />
        <item onClick={openMessages}>{__('Check for &updates')}</item>
        <item onClick={openPreferences}>{__('&Languages...')}</item>
        <separator />
        <item onClick={openStatistics}>{__('&Statistics')}</item>
        <separator />
        <item role="about" onClick={openAbout}>{__('&About fTorrent')}</item>
      </menu>
    </menubar>
  );
}
