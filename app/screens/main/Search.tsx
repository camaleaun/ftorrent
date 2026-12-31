// M18, the web search pane. No search engine comes with the app, so it says where to add one.
import { __, state } from 'forge';
import { openPreferences } from './view.ts';
import './Search.css';

const words = state('');
const off = state(false);

export default function Search() {
  return (
    <view class="m18-pane">
      <view class="m18-line">
        <input class="m18-input" value={words} />
        <button class="m18-button" enabled={off}>{__('Search the web')}</button>
      </view>
      <text>The results open in your browser.</text>
      <text>There is no search engine yet. Add one in the preferences.</text>
      <view class="m18-line">
        <button class="m18-button" onClick={openPreferences}>{__('&Preferences...')}</button>
      </view>
    </view>
  );
}
