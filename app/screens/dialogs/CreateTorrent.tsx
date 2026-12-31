// D04, Create torrent: the source, what goes into the torrent and the options. Files cannot be chosen yet, so there is
// no source and the buttons that need one are off.
import { __, _n, choice, closeWindow, raw, sprintf, state } from 'forge';
import './CreateTorrent.css';

const source = state('');
const skip = state('');
const trackers = state('');
const webSeeds = state('');
const comment = state('');
const piece = choice('auto');
const share = state(false);
const secret = state(false);
const order = state(false);
const off = state(false);

const PIECES = [16, 32, 64, 128, 256, 512, 1024, 2048, 4096];

export default function CreateTorrent() {
  return (
    <window class="d04-window" title={__('Create torrent')}>
      <group class="d04-box" title={__('File or folder')}>
        <input value={source} />
        <view class="d04-line">
          <view class="d04-space" />
          <button enabled={off}>Add a file...</button>
          <button enabled={off}>Add a folder...</button>
        </view>
        <view class="d04-line">
          <text class="d04-term">Files to skip:</text>
          <input class="d04-grow" value={skip} enabled={off} />
        </view>
      </group>
      <group class="d04-box" title={__('Torrent')}>
        <view class="d04-line">
          <text class="d04-term">Trackers:</text>
          <input class="d04-grow" value={trackers} />
        </view>
        <view class="d04-line">
          <text class="d04-term">Web seeds:</text>
          <input class="d04-grow" value={webSeeds} />
        </view>
        <view class="d04-line">
          <text class="d04-term">Comment:</text>
          <input class="d04-grow" value={comment} />
        </view>
        <view class="d04-line">
          <text class="d04-term">Piece size:</text>
          <select class="d04-pieces" group={piece}>
            <option value="auto">{__('Automatic')}</option>
            {PIECES.map((size) => (
              <option value={`k${size}`}>{raw(`${size} kB`)}</option>
            ))}
          </select>
          <text>{sprintf(_n('%d piece', '%d pieces', 0), 0)}</text>
        </view>
      </group>
      <group class="d04-box" title={__('Options')}>
        <checkbox checked={share}>Share after creating</checkbox>
        <checkbox checked={secret}>Private torrent</checkbox>
        <checkbox checked={order}>Keep the order of the files</checkbox>
      </group>
      <view class="d04-space" />
      <view class="d04-line">
        <button class="d04-create" enabled={off}>Create and save...</button>
        <view class="d04-space" />
        <button class="d04-button" cancel onClick={closeWindow}>Close</button>
      </view>
      <progress value={0} />
    </window>
  );
}
