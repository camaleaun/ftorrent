// M12: what to show, the interval and the graph. There is no data yet, so the grid is empty.
import { __, _n, _x, choice, sprintf, raw } from 'forge';
import graph from './graph.svg';

const show = choice('both');
const interval = choice('5s');

const shows = [
  ['both', _x('Download and upload', 'graph')],
  ['down', _x('Download', 'graph')],
  ['up', _x('Upload', 'graph')],
  ['disk', _x('Disk', 'graph')],
  ['cap', _x('Data cap', 'graph')],
  ['history', _x('History', 'graph')],
  ['cost', _x('Protocol cost', 'graph')],
  ['utp', _x('uTP delay', 'graph')],
];
const seconds = (n: number) => sprintf(_n('%d second', '%d seconds', n), n);
const minutes = (n: number) => sprintf(_n('%d minute', '%d minutes', n), n);

export default function Speed() {
  return (
    <view class="m12-tab">
      <view class="m12-line">
        <text>{__('Show:')}</text>
        <select group={show}>
          {shows.map(([value, text]) => <option value={value}>{text}</option>)}
        </select>
        <text>{__('Interval:')}</text>
        <select group={interval}>
          <option value="1s">{seconds(1)}</option>
          <option value="5s">{seconds(5)}</option>
          <option value="30s">{seconds(30)}</option>
          <option value="5m">{minutes(5)}</option>
        </select>
        <view class="space" />
        <text class="m12-down">{_x('Download', 'graph')}</text>
        <text class="m12-up">{_x('Upload', 'graph')}</text>
      </view>
      <icon class="m12-graph" src={graph} />
      <view class="m12-line">
        <text>{raw('0 kB/s')}</text>
        <view class="space" />
        <text>{sprintf(__('One square: %s'), '1 min')}</text>
        <text>{sprintf(__('Time, in steps of %s'), '5 s')}</text>
      </view>
    </view>
  );
}
