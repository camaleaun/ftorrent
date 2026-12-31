// D11, Torrent properties: only its title for now.
import { _x, sprintf } from 'forge';
import './Properties.css';

export default function Properties() {
  return <window class="d11-window" title={sprintf(_x('%s: properties', 'window title'), 'torrent')} />;
}
