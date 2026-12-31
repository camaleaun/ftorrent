// P07, Transfer cap (docs/rea/preferences.md). Nothing counts the data yet.
import { __, _n, _x, choice, invalid, raw, sprintf, state } from 'forge';
import Frame from './Frame.tsx';
import { range } from './range.ts';
import './TransferCap.css';

const capOn = state(false, { save: 'capOn' });
const amount = state(200, { min: 1, max: 1000000, save: 'capAmount' });
const unit = choice('gb', { save: 'capUnit' });
const period = choice('31', { save: 'capDays' });
const counted = choice('both', { save: 'capCounts' });
const days = Array.from({ length: 31 }, (_, index) => index + 1);

// For what nothing does yet.
const later = state(false);

export const title = __('Transfer cap');

export default function TransferCap() {
  return (
    <Frame title={title}>
      <checkbox checked={capOn}>Limit the data in a period</checkbox>
      <group class="pf-group" title={__('Limit')} enabled={capOn}>
        <view class="pf-row">
          <text class="p07-label">Amount:</text>
          <input class="pf-number" value={amount} />
          <select group={unit} class="p07-unit">
            <option value="mb">{raw('MB')}</option>
            <option value="gb">{raw('GB')}</option>
          </select>
        </view>
        <text class="pf-error" visible={invalid(amount)}>{range(1, 1000000)}</text>
        <view class="pf-row">
          <text class="p07-label">Period:</text>
          <select group={period} class="p07-period">
            {days.map((count) => (
              <option value={String(count)}>{sprintf(_n('%d day', '%d days', count), count)}</option>
            ))}
          </select>
        </view>
        <view class="pf-row">
          <text class="p07-label">Count:</text>
          <radio group={counted} value="uploads">{_x('Uploads', 'cap')}</radio>
          <radio group={counted} value="downloads">{_x('Downloads', 'cap')}</radio>
          <radio group={counted} value="both">{_x('Both', 'cap')}</radio>
        </view>
      </group>
      <group class="pf-group" title={__('Used in the period')}>
        <view class="pf-row">
          <text class="p07-label">{_x('Uploads', 'cap')}</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="pf-row">
          <text class="p07-label">{_x('Downloads', 'cap')}</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="pf-row">
          <text class="p07-label">Total:</text>
          <text>{raw('0 B')}</text>
        </view>
        <view class="pf-row">
          <button enabled={later}>Clear the count</button>
        </view>
      </group>
    </Frame>
  );
}
