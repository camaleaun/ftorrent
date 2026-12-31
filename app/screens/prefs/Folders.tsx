// P03 (docs/rea/preferences.md): only its title for now.
import { __ } from 'forge';
import Frame from './Frame.tsx';

export const title = __('Folders');

export default function Folders() {
  return <Frame title={title} />;
}
