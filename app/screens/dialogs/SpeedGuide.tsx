// D07, Speed guide: only its title for now.
import { _x } from 'forge';
import './SpeedGuide.css';

export default function SpeedGuide() {
  return <window class="d07-window" title={_x('Speed guide', 'window title')} />;
}
