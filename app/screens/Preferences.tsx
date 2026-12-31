// The preferences window (docs/rea/preferences.md). The list does not switch pages yet: it shows the first one.
import { closeWindow, saveSettings, unsaved } from 'forge';
import { pages } from './prefs/pages.ts';
import './Preferences.css';

const accept = () => {
  saveSettings();
  closeWindow();
};

const Shown = pages[0].Page;

export default function Preferences() {
  return (
    <view class="prefs">
      <view class="prefs-body">
        <view class="pages">
          {pages.map(({ title, sub }, index) => (
            <view class={`${sub ? 'subpage' : 'page'}${index === 0 ? ' chosen' : ''}`}>
              <text>{title}</text>
            </view>
          ))}
          <view class="stretch" />
        </view>
        <view class="prefs-split" />
        <Shown />
      </view>
      <view class="prefs-rule" />
      <view class="prefs-footer gray-band">
        <view class="stretch" />
        <button class="prefs-button" primary onClick={accept}>OK</button>
        <button class="prefs-button" cancel onClick={closeWindow}>Cancel</button>
        <button class="prefs-button" enabled={unsaved()} onClick={saveSettings}>&amp;Apply</button>
      </view>
    </view>
  );
}
