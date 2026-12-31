// D09, About: only its title for now.
import { _x } from 'forge';
import './About.css';

export default function About() {
  return <window class="d09-window" title={_x('About fTorrent', 'window title')} />;
}
