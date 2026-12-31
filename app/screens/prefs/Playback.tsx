// P11 (docs/rea/preferences.md): only its title for now.
import { _x } from 'forge';
import Frame from './Frame.tsx';

export const title = _x('Playback', 'page');

export default function Playback() {
  return <Frame title={title} />;
}
