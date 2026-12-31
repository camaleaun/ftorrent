// P14 (docs/rea/preferences.md): only its title for now.
import { _x } from 'forge';
import Frame from './Frame.tsx';

export const title = _x('Disk cache', 'page');

export default function DiskCache() {
  return <Frame title={title} />;
}
