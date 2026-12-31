// P15 (docs/rea/preferences.md): only its title for now.
import { _x } from 'forge';
import Frame from './Frame.tsx';

export const title = _x('Run a program', 'page');

export default function RunProgram() {
  return <Frame title={title} />;
}
