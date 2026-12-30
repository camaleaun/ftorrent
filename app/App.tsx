import { raw } from 'forge';
import './App.css';
import Setup from './screens/Setup.tsx';

export const setup = Setup;

export default function App() {
  return (
    <window title={raw('fTorrent 2.2.1')}>
      <view />
    </window>
  );
}
