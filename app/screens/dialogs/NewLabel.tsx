// D13, New label: only its title for now.
import { _x } from 'forge';
import './NewLabel.css';

export default function NewLabel() {
  return <window class="d13-window" title={_x('New label', 'window title')} />;
}
