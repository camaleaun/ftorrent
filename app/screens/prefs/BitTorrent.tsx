// P06, BitTorrent (docs/rea/preferences.md).
import { __, _x, choice, state } from 'forge';
import Frame from './Frame.tsx';
import './BitTorrent.css';

// Exported for the menu of the status bar, which turns the DHT on and off too.
export const dht = state(true, { save: 'dht' });
const dhtNew = state(true, { save: 'dhtNewTorrents' });
const local = state(true, { save: 'localPeers' });
const limitLocal = state(false, { save: 'limitLocalPeers' });
const exchange = state(true, { save: 'peerExchange' });
const scrape = state(true, { save: 'scrape' });
const utp = state(true, { save: 'utp' });
const udp = state(true, { save: 'udpTrackers' });
const encryption = choice('off', { save: 'encryption' });
const legacy = state(true, { save: 'incomingPlain' });

// Typed text is not stored yet.
const reported = state('');

export const title = __('BitTorrent');

export default function BitTorrent() {
  return (
    <Frame title={title}>
      <group class="pf-group" title={__('Finding people')}>
        <view class="pf-cols">
          <view class="pf-col">
            <checkbox checked={dht}>Use DHT</checkbox>
            <checkbox checked={dhtNew}>Use DHT in new torrents</checkbox>
            <checkbox checked={local}>Find people in the local network</checkbox>
            <checkbox checked={exchange}>Exchange peers</checkbox>
          </view>
          <view class="pf-col">
            <checkbox checked={scrape}>Ask trackers for the totals</checkbox>
            <checkbox checked={utp}>Use uTP</checkbox>
            <checkbox checked={udp}>Use UDP trackers</checkbox>
          </view>
        </view>
        <checkbox checked={limitLocal}>Limit the speed in the local network too</checkbox>
        <view class="pf-row">
          <text>Address to tell the trackers:</text>
          <input class="pf-fill" value={reported} />
        </view>
      </group>
      <group class="pf-group" title={__('Encryption')}>
        <view class="pf-row">
          <text>Outgoing encryption:</text>
          <select group={encryption} class="p06-list">
            <option value="off">{_x('Off', 'encryption')}</option>
            <option value="preferred">{_x('Preferred', 'encryption')}</option>
            <option value="required">{_x('Required', 'encryption')}</option>
          </select>
        </view>
        <checkbox checked={legacy}>Accept incoming connections without encryption</checkbox>
      </group>
    </Frame>
  );
}
