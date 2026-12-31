// P06 (docs/rea/preferences.md): only its title for now.
import { __ } from 'forge';
import Frame from './Frame.tsx';

export const title = __('BitTorrent');

export default function BitTorrent() {
  return <Frame title={title} />;
}
