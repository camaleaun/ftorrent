import { _x, raw } from 'forge';
import './App.css';
import Main from './screens/Main.tsx';
import Preferences from './screens/Preferences.tsx';
import Setup from './screens/Setup.tsx';

export const setup = Setup;

function PreferencesWindow() {
  return (
    <window class="prefs-window" title={_x('Preferences', 'window title')}>
      <Preferences />
    </window>
  );
}

export const windows = { preferences: PreferencesWindow };

export default function App() {
  return (
    <window title={raw('fTorrent 2.2.1')}>
      <except windows>
        <Main />
      </except>
      <only windows>
        <view />
      </only>
    </window>
  );
}
