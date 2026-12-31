// P15, Run a program (docs/rea/preferences.md). Nothing is run yet.
import { __, _x, raw, state } from 'forge';
import Frame from './Frame.tsx';
import './RunProgram.css';

const finished = state('');
const changed = state('');

export const title = _x('Run a program', 'page');

export default function RunProgram() {
  return (
    <Frame title={title}>
      <text>When a torrent finishes:</text>
      <input value={finished} />
      <text>When a torrent changes state:</text>
      <input value={changed} />
      <text>You can use these marks in the command:</text>
      <view class="p15-marks">
        <view class="p15-column">
          <view class="p15-row">
            <text class="p15-mark">{raw('%F')}</text>
            <text>{_x('name of the file, if there is only one', 'run')}</text>
          </view>
          <view class="p15-row">
            <text class="p15-mark">{raw('%D')}</text>
            <text>{_x('folder of the files', 'run')}</text>
          </view>
          <view class="p15-row">
            <text class="p15-mark">{raw('%N')}</text>
            <text>{_x('name of the torrent', 'run')}</text>
          </view>
          <view class="p15-row">
            <text class="p15-mark">{raw('%S')}</text>
            <text>{_x('state, as a number', 'run')}</text>
          </view>
        </view>
        <view class="p15-column">
          <view class="p15-row">
            <text class="p15-mark">{raw('%L')}</text>
            <text>{_x('label', 'run')}</text>
          </view>
          <view class="p15-row">
            <text class="p15-mark">{raw('%T')}</text>
            <text>{_x('tracker', 'run')}</text>
          </view>
          <view class="p15-row">
            <text class="p15-mark">{raw('%M')}</text>
            <text>{_x('text of the status', 'run')}</text>
          </view>
          <view class="p15-row">
            <text class="p15-mark">{raw('%I')}</text>
            <text>{_x('identifier in hexadecimal', 'run')}</text>
          </view>
        </view>
      </view>
      <text class="p15-note">The state adds these numbers: started 1, checking 2, start after checking 4, checked 8, error 16, paused 32, automatic 64, loaded 128</text>
    </Frame>
  );
}
