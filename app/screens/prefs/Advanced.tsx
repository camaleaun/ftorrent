// P12 (docs/rea/preferences.md): only its title for now.
import { __ } from 'forge';
import Frame from './Frame.tsx';

export const title = __('Advanced');

export default function Advanced() {
  return <Frame title={title} />;
}
