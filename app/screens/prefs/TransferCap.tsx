// P07 (docs/rea/preferences.md): only its title for now.
import { __ } from 'forge';
import Frame from './Frame.tsx';

export const title = __('Transfer cap');

export default function TransferCap() {
  return <Frame title={title} />;
}
