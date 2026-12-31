// D14, Messages of the app: only its title for now.
import { raw } from 'forge';
import './Messages.css';

export default function Messages() {
  return <window class="d14-window" title={raw('fTorrent')} />;
}
