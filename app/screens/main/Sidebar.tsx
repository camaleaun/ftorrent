// M04, the sidebar: the rows pick what is shown beside it. The program counts the torrents.
import { __, _x, programText, raw } from 'forge';
import torrents from '../../icons/torrents.svg';
import downloading from '../../icons/downloading.svg';
import completed from '../../icons/completed.svg';
import active from '../../icons/active.svg';
import inactive from '../../icons/inactive.svg';
import label from '../../icons/label.svg';
import feeds from '../../icons/feeds.svg';
import search from '../../icons/search.svg';
import { FeedMenu, SidebarTorrentMenu } from './menus.tsx';
import { sampleText } from '../sample.ts';
import { searchRow, section, sidebar } from './view.ts';
import './Sidebar.css';

const none = { '': '0' };
const countAll = programText('countAll', { texts: none, preview: sampleText('countAll') });
const countDownloading = programText('countDownloading', { texts: none, preview: sampleText('countDownloading') });
const countCompleted = programText('countCompleted', { texts: none, preview: sampleText('countCompleted') });
const countActive = programText('countActive', { texts: none, preview: sampleText('countActive') });
const countInactive = programText('countInactive', { texts: none, preview: sampleText('countInactive') });

export default function Sidebar() {
  return (
    <view class="m04-side" visible={sidebar}>
      <view class="m04-list">
        <radio row group={section} value="search" icon={search} visible={searchRow}>{__('Search the web')}</radio>
        <view class="m04-group" contextMenu={<SidebarTorrentMenu />}>
          <radio row group={section} value="all" icon={torrents} count={countAll}>{_x('All', 'torrents')}</radio>
          <view class="m04-child">
            <radio row group={section} value="downloading" icon={downloading} count={countDownloading}>{_x('Downloading', 'torrents')}</radio>
            <radio row group={section} value="completed" icon={completed} count={countCompleted}>{_x('Completed', 'torrents')}</radio>
            <radio row group={section} value="active" icon={active} count={countActive}>{_x('Active', 'torrents')}</radio>
            <radio row group={section} value="inactive" icon={inactive} count={countInactive}>{_x('Inactive', 'torrents')}</radio>
            <radio row group={section} value="labels" icon={label}>{__('Labels')}</radio>
          </view>
        </view>
        <view class="m04-rule" />
        <view class="m04-group" contextMenu={<FeedMenu />}>
          <radio row group={section} value="feeds" icon={feeds} count={raw('0')}>{__('Feeds')}</radio>
        </view>
        <view class="space" />
      </view>
      <view class="split" />
    </view>
  );
}
