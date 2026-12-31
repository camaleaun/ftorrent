// D10, Confirm removal: only its title for now.
import { _x } from 'forge';
import './ConfirmRemove.css';

export default function ConfirmRemove() {
  return <window class="d10-window" title={_x('Remove', 'window title')} />;
}
