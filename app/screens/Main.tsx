// The main window with nothing in it yet: the regions of docs/rea/main-window.md. The toolbar, the list and the tabs
// only show what they will be, but for the toolbar buttons that open a window.
import { __, _x, openWindow, raw, sprintf, state } from 'forge';
import add from '../icons/add.svg';
import addUrl from '../icons/add-url.svg';
import create from '../icons/create.svg';
import remove from '../icons/remove.svg';
import start from '../icons/start.svg';
import pause from '../icons/pause.svg';
import stop from '../icons/stop.svg';
import moveUp from '../icons/move-up.svg';
import moveDown from '../icons/move-down.svg';
import preferences from '../icons/preferences.svg';
import torrents from '../icons/torrents.svg';
import downloading from '../icons/downloading.svg';
import completed from '../icons/completed.svg';
import active from '../icons/active.svg';
import inactive from '../icons/inactive.svg';
import label from '../icons/label.svg';
import feeds from '../icons/feeds.svg';
import './Main.css';

const off = state(false);
// Named, one each: a handler takes the name of its function.
const openAddTorrent = () => openWindow('add');
const openAddLink = () => openWindow('addLink');
const openCreateTorrent = () => openWindow('create');
const openPreferences = () => openWindow('preferences');

export default function Main() {
  return (
    <view class="main">
      <view class="sidebar">
        <view class="row selected"><icon class="glyph" src={torrents} /><text>Torrents</text><text class="muted">{raw('0')}</text></view>
        <view class="row child"><icon class="glyph" src={downloading} /><text>{_x('Downloading', 'torrents')}</text><text class="muted">{raw('0')}</text></view>
        <view class="row child"><icon class="glyph" src={completed} /><text>{_x('Completed', 'torrents')}</text><text class="muted">{raw('0')}</text></view>
        <view class="row child"><icon class="glyph" src={active} /><text>{_x('Active', 'torrents')}</text><text class="muted">{raw('0')}</text></view>
        <view class="row child"><icon class="glyph" src={inactive} /><text>{_x('Inactive', 'torrents')}</text><text class="muted">{raw('0')}</text></view>
        <view class="row child"><icon class="glyph" src={label} /><text>Labels</text></view>
        <view class="row"><icon class="glyph" src={feeds} /><text>Feeds</text><text class="muted">{raw('0')}</text></view>
        <view class="space" />
      </view>
      <view class="split" />
      <view class="pane white-pane">
        <view class="toolbar">
          <button class="tool" icon={add} onClick={openAddTorrent} />
          <button class="tool" icon={addUrl} onClick={openAddLink} />
          <view class="gap" />
          <button class="tool" icon={create} onClick={openCreateTorrent} />
          <view class="gap" />
          <button class="tool" icon={remove} enabled={off} />
          <view class="gap" />
          <button class="tool" icon={start} enabled={off} />
          <button class="tool" icon={pause} enabled={off} />
          <button class="tool" icon={stop} enabled={off} />
          <view class="gap" />
          <button class="tool" icon={moveUp} enabled={off} />
          <button class="tool" icon={moveDown} enabled={off} />
          <view class="gap" />
          <button class="tool" icon={preferences} onClick={openPreferences} />
          <view class="space" />
        </view>
        <view class="rule" />
        <view class="head gray-band">
          <text class="name">Name</text>
          <text class="narrow">{_x('Queue', 'column')}</text>
          <text class="cell">Size</text>
          <text class="cell">{_x('Done', 'column')}</text>
          <text class="cell">Status</text>
          <text class="cell">Seeds</text>
          <text class="cell">{_x('Peers', 'column')}</text>
          <text class="wide">Down speed</text>
          <text class="wide">Up speed</text>
        </view>
        <view class="rule" />
        <view class="list" />
        <view class="rule" />
        <view class="tabs">
          <button enabled={off}>{_x('General', 'tab')}</button>
          <button enabled={off}>{_x('Trackers', 'tab')}</button>
          <button enabled={off}>{_x('Peers', 'tab')}</button>
          <button enabled={off}>{_x('Pieces', 'tab')}</button>
          <button enabled={off}>{_x('Files', 'tab')}</button>
          <button enabled={off}>{_x('Speed', 'tab')}</button>
          <button enabled={off}>{_x('Log', 'tab')}</button>
          <view class="space" />
        </view>
        <view class="details" />
        <view class="rule" />
        <view class="status gray-band">
          <view class="space" />
          <text>DHT: off</text>
          <text>{sprintf(_x('D: %s/s T: %s', 'download'), '0.0 kB', '0 B')}</text>
          <text>{sprintf(_x('U: %s/s T: %s', 'upload'), '0.0 kB', '0 B')}</text>
        </view>
      </view>
    </view>
  );
}
