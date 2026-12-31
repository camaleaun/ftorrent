// D03, Add a feed: the address and what to download from it. Nothing is fetched yet.
import { __, _x, choice, closeWindow, is, state } from 'forge';
import './Feed.css';

const address = state('');
const named = state(false);
const name = state('');
const mode = choice('choose');
const skipRepeated = state(false);

export default function Feed() {
  return (
    <window class="d03-window" title={_x('Add a feed', 'window title')}>
      <group class="d03-box" title={__('Feed')}>
        <view class="d03-line">
          <text class="d03-term">Feed address:</text>
          <input class="d03-grow" value={address} />
        </view>
        <view class="d03-line">
          <checkbox class="d03-term" checked={named}>Name to show:</checkbox>
          <input class="d03-grow" value={name} enabled={named} />
        </view>
      </group>
      <group class="d03-box" title={__('Downloads')}>
        <radio group={mode} value="choose">{__('Let me choose what to download')}</radio>
        <radio group={mode} value="all">{__('Download everything that appears')}</radio>
        <view class="d03-inner">
          <checkbox checked={skipRepeated} enabled={is(mode, 'all')}>Skip episodes I already have</checkbox>
        </view>
      </group>
      <view class="d03-space" />
      <view class="d03-buttons">
        <button class="d03-button" primary onClick={closeWindow}>OK</button>
        <button class="d03-button" cancel onClick={closeWindow}>Cancel</button>
      </view>
    </window>
  );
}
