// P09 (docs/rea/preferences.md): only its title for now.
import { __ } from 'forge';
import Frame from './Frame.tsx';

export const title = __('Scheduler');

export default function Scheduler() {
  return <Frame title={title} />;
}
