// P05 (docs/rea/preferences.md): only its title for now.
import { __ } from 'forge';
import Frame from './Frame.tsx';

export const title = __('Bandwidth');

export default function Bandwidth() {
  return <Frame title={title} />;
}
