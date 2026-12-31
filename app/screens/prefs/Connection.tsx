// P04 (docs/rea/preferences.md): only its title for now.
import { __ } from 'forge';
import Frame from './Frame.tsx';

export const title = __('Connection');

export default function Connection() {
  return <Frame title={title} />;
}
