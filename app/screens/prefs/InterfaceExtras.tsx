// P13 (docs/rea/preferences.md): only its title for now.
import { _x } from 'forge';
import Frame from './Frame.tsx';

export const title = _x('Interface extras', 'page');

export default function InterfaceExtras() {
  return <Frame title={title} />;
}
