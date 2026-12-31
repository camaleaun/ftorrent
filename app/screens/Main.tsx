// The regions of docs/rea/main-window.md; the parts are in main/.
import { __, _x, is, not } from 'forge';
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
import List from './main/List.tsx';
import Search from './main/Search.tsx';
import Sidebar from './main/Sidebar.tsx';
import StatusBar from './main/StatusBar.tsx';
import {
  canPause, canStart, off, openAddLink, openAddTorrent, openCreateTorrent, openPreferences, openRemove, picked, searchRow,
  section, toolbar,
} from './main/view.ts';
import './Main.css';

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
            <button class="tool" icon={remove} enabled={picked} onClick={openRemove} />
            <view class="gap" />
            <button class="tool" icon={start} enabled={canStart} />
            <button class="tool" icon={pause} enabled={canPause} />
            <button class="tool" icon={stop} enabled={canPause} />
            <view class="gap" />
            <button class="tool" icon={moveUp} enabled={off} />
            <button class="tool" icon={moveDown} enabled={off} />
            <view class="gap" />
            <button class="tool" icon={preferences} onClick={openPreferences} />
            <view class="space" />
          </view>
          <view class="rule" />
        </view>
        <view class="m01-block" visible={searchRow}>
          <view class="m01-block" visible={is(section, 'search')}>
            <Search />
            <view class="rule" />
          </view>
        </view>
        <view class="m01-content" visible={is(section, 'feeds')}>
          <table class="m16-head">
            <column width={300}>{__('Name')}</column>
            <column width={150}>{_x('Feed', 'column')}</column>
            <column width={130}>{_x('Published', 'column')}</column>
            <column width={110}>{__('Status')}</column>
          </table>
          <view class="m01-note">
            <text>{__('No feeds yet. Add one from the File menu.')}</text>
          </view>
        </view>
        <view class="m01-content" visible={not(is(section, 'feeds'))}>
          <List />
          <Details />
        </view>
        <StatusBar />
      </view>
    </view>
  );
}
