// D12, Advanced tab of the properties (D11): the web seeds and the program to run, with the marks of P15. It scrolls.
import { __, _x, raw, state } from 'forge';
import './PropertiesAdvanced.css';

const webSeeds = state('');
const program = state('');
const off = state(false);

export default function PropertiesAdvanced() {
  return (
    <view class="d12-tab">
      <group class="d12-box" title={__('Web seeds')}>
        <input value={webSeeds} lines={4} />
      </group>
      <group class="d12-box" title={__('Run a program')}>
        <text>When this torrent finishes:</text>
        <view class="d12-line">
          <input class="d12-grow" value={program} />
          <button enabled={off}>Browse...</button>
        </view>
        <text>You can use these marks in the command:</text>
        <view class="d12-line">
          <text class="d12-mark">{raw('%F')}</text>
          <text>{_x('name of the file, if there is only one', 'run')}</text>
        </view>
        <view class="d12-line">
          <text class="d12-mark">{raw('%D')}</text>
          <text>{_x('folder of the files', 'run')}</text>
        </view>
        <view class="d12-line">
          <text class="d12-mark">{raw('%N')}</text>
          <text>{_x('name of the torrent', 'run')}</text>
        </view>
        <view class="d12-line">
          <text class="d12-mark">{raw('%S')}</text>
          <text>{_x('state, as a number', 'run')}</text>
        </view>
        <view class="d12-line">
          <text class="d12-mark">{raw('%L')}</text>
          <text>{_x('label', 'run')}</text>
        </view>
        <view class="d12-line">
          <text class="d12-mark">{raw('%T')}</text>
          <text>{_x('tracker', 'run')}</text>
        </view>
        <view class="d12-line">
          <text class="d12-mark">{raw('%M')}</text>
          <text>{_x('text of the status', 'run')}</text>
        </view>
        <view class="d12-line">
          <text class="d12-mark">{raw('%I')}</text>
          <text>{_x('identifier in hexadecimal', 'run')}</text>
        </view>
        <text class="d12-note">The state adds these numbers: started 1, checking 2, start after checking 4, checked 8, error 16, paused 32, automatic 64, loaded 128</text>
      </group>
    </view>
  );
}
