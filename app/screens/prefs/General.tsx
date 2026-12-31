// P01, General (docs/rea/preferences.md).
import { __, _x, sprintf, state } from 'forge';
import { autostart, isDefault } from '../settings.ts';
import Frame from './Frame.tsx';
import './General.css';

// Kept, but nothing uses them yet.
const checkDefault = state(true, { save: 'checkDefault' });
const checkUpdates = state(true, { save: 'checkUpdates' });
const betas = state(false, { save: 'betaUpdates' });
const details = state(true, { save: 'sendDetails' });
const bossKey = state('');
const askPassword = state(false, { save: 'hidePassword' });
const password = state('');
const suffix = state(false, { save: 'unfinishedSuffix' });
const reserve = state(false, { save: 'reserveSpace' });
const awake = state(true, { save: 'keepAwake' });

export const title = _x('General', 'page');

export default function General() {
  return (
    <Frame title={title}>
      <group class="box p01-box" title={__('Language')}>
        <view class="pair">
          <text>Language:</text>
          <select language class="language-list" />
          <button class="p01-button">More languages...</button>
        </view>
      </group>
      <group class="box p01-box" title={__('System')}>
        <checkbox checked={autostart}>Start with the computer</checkbox>
        <checkbox checked={isDefault}>Open torrent files and magnet links with fTorrent</checkbox>
        <view class="pair">
          <checkbox checked={checkDefault}>Check this every time fTorrent opens</checkbox>
          <only windows>
            <view class="stretch" />
            <button class="p01-wide-button">Install IPv6/Teredo</button>
          </only>
        </view>
      </group>
      <group class="box p01-box" title={__('Privacy')}>
        <view class="pair">
          <checkbox checked={checkUpdates}>Check for updates automatically</checkbox>
          <checkbox checked={betas}>Offer test versions too</checkbox>
        </view>
        <checkbox checked={details}>Send details with the update check: version and system (anonymous)</checkbox>
        <view class="pair">
          <text>Shortcut that hides fTorrent:</text>
          <input class="p01-input" value={bossKey} />
          <view class="stretch" />
          <button class="p01-button">Clear the history...</button>
        </view>
        <view class="pair">
          <checkbox checked={askPassword}>Ask for a password to show it again:</checkbox>
          <input class="p01-input" value={password} enabled={askPassword} />
        </view>
      </group>
      <group class="box p01-box" title={__('While downloading')}>
        <checkbox checked={suffix}>{sprintf(__('Add %s to the name of unfinished files'), '.part')}</checkbox>
        <checkbox checked={reserve}>Reserve the space on the disk first</checkbox>
        <checkbox checked={awake}>Keep the computer awake during transfers</checkbox>
      </group>
    </Frame>
  );
}
