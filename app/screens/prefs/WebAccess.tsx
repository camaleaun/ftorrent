// P10 (docs/rea/preferences.md): only its title for now.
import { _x } from 'forge';
import Frame from './Frame.tsx';

export const title = _x('Web access', 'page');

export default function WebAccess() {
  return <Frame title={title} />;
}
