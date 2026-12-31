// D03, Add and edit a feed: only its title for now.
import { _x } from 'forge';
import './Feed.css';

export default function Feed() {
  return <window class="d03-window" title={_x('Add a feed', 'window title')} />;
}
