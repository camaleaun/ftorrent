// D02, Add from a link: only its title for now.
import { _x } from 'forge';
import './AddLink.css';

export default function AddLink() {
  return <window class="d02-window" title={_x('Add from a link', 'window title')} />;
}
