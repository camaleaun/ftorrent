// P08 (docs/rea/preferences.md): only its title for now.
import { _x } from 'forge';
import Frame from './Frame.tsx';

export const title = _x('Queue', 'page');

export default function Queue() {
  return <Frame title={title} />;
}
