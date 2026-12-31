// The preferences window (docs/rea/preferences.md): the rows of the list pick the page shown beside it.
import { closeWindow, is, saveSettings, unsaved } from 'forge';
import { page, pages } from './prefs/pages.ts';
import './Preferences.css';

const accept = () => {
  saveSettings();
  closeWindow();
};

export default function Preferences() {
  return (
    <view class="prefs">
      <view class="prefs-body">
        <view class="pages">
          {pages.map(({ id, title, sub }) =>
            sub ? (
              <view class="subpage">
                <radio row group={page} value={id}>{title}</radio>
              </view>
            ) : (
              <radio row group={page} value={id}>{title}</radio>
            ),
          )}
          <view class="stretch" />
        </view>
        <view class="prefs-split" />
        {pages.map(({ id, Page }) => (
          <view class="prefs-page" visible={is(page, id)}>
            <Page />
          </view>
        ))}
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
