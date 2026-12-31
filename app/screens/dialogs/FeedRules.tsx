// D05, Feed rules: the rules and the history (D06), picked by the tabs. No rule is read or stored yet, and a handler
// cannot add one, so the list holds the rule that Add would make.
import { __, _n, _x, choice, closeWindow, is, raw, sprintf, state } from 'forge';
import FeedHistory from './FeedHistory.tsx';
import './FeedRules.css';

const tab = choice('rules');
const rule = choice('new');
const contains = state('');
const without = state('');
const folder = state('');
const feed = choice('all');
const quality = choice('any');
const episodes = state('');
const original = state(false);
const hold = state(false);
const first = state(false);
const skipRepeated = state(false);
const wait = choice('none');
const label = choice('none');
const off = state(false);

export default function FeedRules() {
  return (
    <window class="d05-window" title={_x('Feed rules', 'window title')}>
      <view class="d05-tabs gray-band">
        <radio row class="d05-tab" group={tab} value="rules">{_x('Rules', 'tab')}</radio>
        <radio row class="d05-tab" group={tab} value="history">{_x('History', 'tab')}</radio>
      </view>
      <view class="d05-rule" />
      <view class="d05-body white-pane" visible={is(tab, 'rules')}>
        <view class="d05-side">
          <table class="d05-list" group={rule}>
            <column width={150}>{''}</column>
            <row value="new" cells={[__('New rule')]} />
          </table>
          <view class="d05-line">
            <button class="d05-half" enabled={off}>Add</button>
            <button class="d05-half" enabled={off}>Delete</button>
          </view>
        </view>
        <group class="d05-box" title={__('Rule')}>
          <view class="d05-line">
            <text class="d05-term">Contains:</text>
            <input class="d05-grow" value={contains} />
          </view>
          <view class="d05-line">
            <text class="d05-term">Does not contain:</text>
            <input class="d05-grow" value={without} />
          </view>
          <view class="d05-line">
            <text class="d05-term">Save in:</text>
            <input class="d05-grow" value={folder} />
            <button enabled={off}>Browse...</button>
          </view>
          <view class="d05-line">
            <text class="d05-term">Feed:</text>
            <select class="d05-grow" group={feed}>
              <option value="all">{_x('All', 'feeds')}</option>
            </select>
          </view>
          <view class="d05-line">
            <text class="d05-term">Quality:</text>
            <select class="d05-grow" group={quality}>
              <option value="any">{_x('Any', 'quality')}</option>
            </select>
          </view>
          <view class="d05-line">
            <text class="d05-long">Episodes, such as 1x12-14:</text>
            <input class="d05-grow" value={episodes} />
          </view>
          <checkbox checked={original}>Compare with the original name</checkbox>
          <checkbox checked={hold}>Do not start by itself</checkbox>
          <checkbox checked={first}>Put first in the queue when added</checkbox>
          <checkbox checked={skipRepeated}>Skip repeated episodes</checkbox>
          <view class="d05-line">
            <text class="d05-long">Wait between downloads:</text>
            <select class="d05-grow" group={wait}>
              <option value="none">{_x('None', 'wait')}</option>
              <option value="once">{_x('Download only once', 'wait')}</option>
              <option value="h12">{sprintf(_n('%d hour', '%d hours', 12), 12)}</option>
              {[1, 2, 3, 4].map((n) => (
                <option value={`d${n}`}>{sprintf(_n('%d day', '%d days', n), n)}</option>
              ))}
              {[1, 2, 3].map((n) => (
                <option value={`w${n}`}>{sprintf(_n('%d week', '%d weeks', n), n)}</option>
              ))}
              <option value="month">{sprintf(_n('%d month', '%d months', 1), 1)}</option>
            </select>
            <button enabled={off}>Start again</button>
          </view>
          <view class="d05-line">
            <text class="d05-long">Label for the new torrents:</text>
            <select class="d05-grow" group={label}>
              <option value="none">{__('No label')}</option>
            </select>
          </view>
        </group>
      </view>
      <view class="d05-history white-pane" visible={is(tab, 'history')}>
        <FeedHistory />
      </view>
      <view class="d05-rule" />
      <view class="d05-footer gray-band">
        <button class="d05-button" enabled={off}>Help</button>
        <view class="d05-space" />
        <button class="d05-button" cancel onClick={closeWindow}>Close</button>
      </view>
    </window>
  );
}
