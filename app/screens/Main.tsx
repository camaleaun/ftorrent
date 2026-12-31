// The regions of docs/rea/main-window.md. The list only has its header until there are tables; the other parts are
// in main/.
import { __, _x, is, not, state } from 'forge';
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
import Details from './main/Details.tsx';
import Search from './main/Search.tsx';
import Sidebar from './main/Sidebar.tsx';
import StatusBar from './main/StatusBar.tsx';
import { openAddLink, openAddTorrent, openCreateTorrent, openPreferences, section, toolbar } from './main/view.ts';
import './Main.css';

const off = state(false);

export default function Main() {
  return (
    <view class="main">
      <Sidebar />
      <view class="pane white-pane">
        <view class="m01-block" visible={toolbar}>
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
        </view>
        <view class="m01-content" visible={is(section, 'search')}>
          <Search />
        </view>
        <view class="m01-content m01-note" visible={is(section, 'feeds')}>
          <text>No feeds yet. Add one from the File menu.</text>
        </view>
        <view class="m01-content" visible={not(is(section, 'search'))}>
          <view class="m01-content" visible={not(is(section, 'feeds'))}>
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
            <Details />
          </view>
        </view>
        <StatusBar />
      </view>
    </view>
  );
}
