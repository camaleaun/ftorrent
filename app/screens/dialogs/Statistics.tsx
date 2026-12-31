// D08, Statistics: the totals, all zero until there is an engine.
import { __, _x, closeWindow, raw } from 'forge';
import './Statistics.css';

export default function Statistics() {
  return (
    <window class="d08-window" title={_x('Statistics', 'window title')}>
      <group class="d08-box" title={__('Transfers')}>
        <view class="d08-line">
          <text class="d08-term">Sent since fTorrent opened:</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Received since fTorrent opened:</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Sent today:</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Received today:</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">In the last 31 days:</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Sent in total:</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Received in total:</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Ratio in total:</text>
          <text>{raw('—')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Time open in total:</text>
          <text>{raw('—')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Torrents added:</text>
          <text>{raw('0')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Times opened:</text>
          <text>{raw('0')}</text>
        </view>
        <view class="d08-line">
          <text class="d08-term">Last opened:</text>
          <text>{raw('—')}</text>
        </view>
      </group>
      <group class="d08-box" title={__('Connections now')}>
        <view class="d08-columns">
          <view class="d08-column">
            <view class="d08-line">
              <text class="d08-short">Incoming:</text>
              <text>{raw('0')}</text>
            </view>
            <view class="d08-line">
              <text class="d08-short">Outgoing:</text>
              <text>{raw('0')}</text>
            </view>
            <view class="d08-line">
              <text class="d08-short">Greeting:</text>
              <text>{raw('0')}</text>
            </view>
          </view>
          <view class="d08-column">
            <view class="d08-line">
              <text class="d08-short">Connecting with uTP:</text>
              <text>{raw('0')}</text>
            </view>
            <view class="d08-line">
              <text class="d08-short">Connecting with TCP:</text>
              <text>{raw('0')}</text>
            </view>
            <view class="d08-line">
              <text class="d08-short">Half open:</text>
              <text>{raw('0')}</text>
            </view>
          </view>
        </view>
      </group>
      <view class="d08-space" />
      <view class="d08-buttons">
        <button class="d08-button" cancel onClick={closeWindow}>OK</button>
      </view>
    </window>
  );
}
