// P09, Scheduler (docs/rea/preferences.md). The week grid is a drawing until it can be edited.
import { __, _x, not, state } from 'forge';
import Frame from './Frame.tsx';
import week from './week.svg';
import './Scheduler.css';

// Kept, but nothing uses them yet.
export const use = state(false, { save: 'useSchedule' });
const upload = state(0, { min: 0, max: 1000000, save: 'scheduleUpload' });
const download = state(0, { min: 0, max: 1000000, save: 'scheduleDownload' });
const noDht = state(true, { save: 'scheduleNoDht' });

export const title = __('Scheduler');

export default function Scheduler() {
  return (
    <Frame title={title}>
      <checkbox checked={use}>Use the schedule</checkbox>
      <group class="box" title={__('Week')}>
        <view class="p09-week">
          <view class="p09-days">
            <text class="p09-day">{_x('Mon', 'day')}</text>
            <text class="p09-day">{_x('Tue', 'day')}</text>
            <text class="p09-day">{_x('Wed', 'day')}</text>
            <text class="p09-day">{_x('Thu', 'day')}</text>
            <text class="p09-day">{_x('Fri', 'day')}</text>
            <text class="p09-day">{_x('Sat', 'day')}</text>
            <text class="p09-day">{_x('Sun', 'day')}</text>
          </view>
          <view visible={use}>
            <icon src={week} class="p09-grid p09-on" />
          </view>
          <view visible={not(use)}>
            <icon src={week} class="p09-grid p09-off" />
          </view>
        </view>
        <view class="p09-legend">
          <view class="p09-key">
            <view class="p09-swatch p09-full" />
            <text>{_x('Full speed', 'schedule')}</text>
          </view>
          <view class="p09-key">
            <view class="p09-swatch p09-limited" />
            <text>{_x('Limited', 'schedule')}</text>
          </view>
          <view class="p09-key">
            <view class="p09-swatch p09-stopped" />
            <text>{_x('Stopped', 'schedule')}</text>
          </view>
          <view class="p09-key">
            <view class="p09-swatch p09-share" />
            <text>{_x('Only share', 'schedule')}</text>
          </view>
        </view>
      </group>
      <group class="box" title={__('Limited hours')} enabled={use}>
        <view class="p09-row">
          <text class="p09-label">Upload limit (kB/s):</text>
          <input class="p09-number" value={upload} />
        </view>
        <view class="p09-row">
          <text class="p09-label">Download limit (kB/s):</text>
          <input class="p09-number" value={download} />
        </view>
        <checkbox checked={noDht}>Turn off DHT in the stopped hours</checkbox>
      </group>
    </Frame>
  );
}
