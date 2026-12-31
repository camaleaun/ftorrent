// The preferences window on its General page (docs/rea/preferences.md). The other pages come when forge has a tree.
import { __, _x, closeWindow, saveSettings, state, unsaved } from 'forge';
import { autostart, isDefault } from './settings.ts';
import './Preferences.css';

const checkDefault = state(true, { save: 'checkDefault' });
const checkUpdates = state(true, { save: 'checkUpdates' });
const betas = state(false, { save: 'betaUpdates' });
const details = state(true, { save: 'sendDetails' });
// Kept, but nothing uses them yet.
const later = state(false);

const accept = () => {
  saveSettings();
  closeWindow();
};

export default function Preferences() {
  return (
    <view class="prefs">
      <view class="prefs-body">
        <view class="pages">
          <view class="page chosen"><text>{_x('General', 'page')}</text></view>
          <view class="page"><text>Interface</text></view>
          <view class="page"><text>Folders</text></view>
          <view class="page"><text>Connection</text></view>
          <view class="page"><text>Bandwidth</text></view>
          <view class="page"><text>BitTorrent</text></view>
          <view class="page"><text>Transfer cap</text></view>
          <view class="page"><text>{_x('Queue', 'page')}</text></view>
          <view class="page"><text>Scheduler</text></view>
          <view class="page"><text>Advanced</text></view>
          <view class="stretch" />
        </view>
        <view class="prefs-split" />
        <view class="sheet">
          <view class="band"><text class="band-title">{_x('General', 'page')}</text></view>
          <view class="prefs-rule" />
          <view class="groups">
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
              <checkbox checked={details} enabled={later}>Send detailed information when checking for updates (always anonymous)</checkbox>
            </group>
            <view class="stretch" />
          </view>
        </view>
      </view>
      <view class="prefs-rule" />
      <view class="prefs-footer">
        <view class="stretch" />
        <button class="prefs-button" primary onClick={accept}>OK</button>
        <button class="prefs-button" cancel onClick={closeWindow}>Cancel</button>
        <button class="prefs-button" enabled={unsaved()} onClick={saveSettings}>&amp;Apply</button>
      </view>
    </view>
  );
}
