// D05, Feed rules: only its title for now.
import { _x } from 'forge';
import './FeedRules.css';

export default function FeedRules() {
  return <window class="d05-window" title={_x('Feed rules', 'window title')} />;
}
