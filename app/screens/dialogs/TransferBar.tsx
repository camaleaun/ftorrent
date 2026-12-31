// M19, Floating transfer bar: only its title for now.
import { raw } from 'forge';
import './TransferBar.css';

export default function TransferBar() {
  return <window class="m19-window" title={raw('fTorrent')} />;
}
