// P02 (docs/rea/preferences.md): only its title for now.
import { __ } from 'forge';
import Frame from './Frame.tsx';

export const title = __('Interface');

export default function Interface() {
  return <Frame title={title} />;
}
