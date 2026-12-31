import { __, _x, quit, raw } from 'forge';
import './App.css';
import './screens/Bands.css';
import Main from './screens/Main.tsx';
import MenuBar from './screens/main/MenuBar.tsx';
import { openAddTorrent, openPreferences } from './screens/main/view.ts';
import { closeToTray } from './screens/prefs/Interface.tsx';
import QuitQuestion from './screens/main/QuitQuestion.tsx';
import Preferences from './screens/Preferences.tsx';
import Setup from './screens/Setup.tsx';
import AddTorrent from './screens/dialogs/AddTorrent.tsx';
import AddLink from './screens/dialogs/AddLink.tsx';
import Feed from './screens/dialogs/Feed.tsx';
import CreateTorrent from './screens/dialogs/CreateTorrent.tsx';
import FeedRules from './screens/dialogs/FeedRules.tsx';
import SpeedGuide from './screens/dialogs/SpeedGuide.tsx';
import Statistics from './screens/dialogs/Statistics.tsx';
import About from './screens/dialogs/About.tsx';
import ConfirmRemove from './screens/dialogs/ConfirmRemove.tsx';
import Properties from './screens/dialogs/Properties.tsx';
import NewLabel from './screens/dialogs/NewLabel.tsx';
import Messages from './screens/dialogs/Messages.tsx';
import TransferBar from './screens/dialogs/TransferBar.tsx';

export const setup = Setup;

function PreferencesWindow() {
  return (
    <window class="prefs-window" title={_x('Preferences', 'window title')}>
      <Preferences />
    </window>
  );
}

// A window nothing opens yet is left out of the build.
export const windows = {
  preferences: PreferencesWindow,
  add: AddTorrent,
  addLink: AddLink,
  feed: Feed,
  create: CreateTorrent,
  feedRules: FeedRules,
  speedGuide: SpeedGuide,
  statistics: Statistics,
  about: About,
  confirmRemove: ConfirmRemove,
  properties: Properties,
  newLabel: NewLabel,
  messages: Messages,
  transferBar: TransferBar,
  quit: QuitQuestion,
};

export default function App() {
  return (
    <window title={raw('fTorrent 2.2.1')}>
      <MenuBar />
      <tray closeToTray={closeToTray}>
        <item role="show">{__('&Show fTorrent')}</item>
        <separator />
        <item onClick={openAddTorrent}>{__('&Add torrent...')}</item>
        <item onClick={openPreferences}>{__('&Preferences...')}</item>
        <separator />
        <item onClick={quit}>{__('E&xit')}</item>
      </tray>
      <Main />
    </window>
  );
}
