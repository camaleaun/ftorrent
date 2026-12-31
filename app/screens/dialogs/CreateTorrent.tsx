// D04, Create torrent: only its title for now.
import { __ } from 'forge';
import './CreateTorrent.css';

export default function CreateTorrent() {
  return <window class="d04-window" title={__('Create torrent')} />;
}
