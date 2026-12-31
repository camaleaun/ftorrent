// D01, Add torrent: only its title for now.
import { _x, sprintf } from 'forge';
import './AddTorrent.css';

export default function AddTorrent() {
  return <window class="d01-window" title={sprintf(_x('Add %s', 'window title'), 'torrent')} />;
}
