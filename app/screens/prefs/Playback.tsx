// P11, Playback (docs/rea/preferences.md). Nothing plays yet.
import { __, _x, not, state } from 'forge';
import Frame from './Frame.tsx';
import './Playback.css';

const play = state(false, { save: 'playFiles' });
const systemPlayer = state(true, { save: 'systemPlayer' });
const command = state('');

export const title = _x('Playback', 'page');

export default function Playback() {
  return (
    <Frame title={title}>
      <checkbox checked={play}>Play files from fTorrent</checkbox>
      <group class="box" title={__('Player')} enabled={play}>
        <checkbox checked={systemPlayer}>Use the player of the system</checkbox>
        <input value={command} enabled={not(systemPlayer)} />
        <text class="p11-note">%1 is the place of the file in the command.</text>
      </group>
    </Frame>
  );
}
