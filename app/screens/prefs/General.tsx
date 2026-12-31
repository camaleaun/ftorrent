// P01, General (docs/rea/preferences.md).
import { __, _x, state } from 'forge';
import { autostart, isDefault } from '../settings.ts';
import Frame from './Frame.tsx';
import './General.css';

const checkDefault = state(true, { save: 'checkDefault' });
const checkUpdates = state(true, { save: 'checkUpdates' });
const betas = state(false, { save: 'betaUpdates' });
const details = state(true, { save: 'sendDetails' });
// Kept, but nothing uses them yet.
const later = state(false);

export const title = _x('General', 'page');

export default function General() {
  return (
    <Frame title={title}>
      <group class="box" title={__('Language')}>
        <view class="pair">
          <text>Language:</text>
          <select language class="language-list" />
        </view>
      </group>
      <group class="box" title={__('System')}>
        <checkbox checked={autostart}>Start with the computer</checkbox>
        <checkbox checked={isDefault}>Open torrent files and magnet links with fTorrent</checkbox>
        <checkbox checked={checkDefault} enabled={later}>Check this every time fTorrent opens</checkbox>
      </group>
      <group class="box" title={__('Privacy')}>
        <checkbox checked={checkUpdates} enabled={later}>Check for updates automatically</checkbox>
        <checkbox checked={betas} enabled={later}>Offer test versions too</checkbox>
        <checkbox checked={details} enabled={later}>Send details with the update check: version and system (anonymous)</checkbox>
      </group>
    </Frame>
  );
}
