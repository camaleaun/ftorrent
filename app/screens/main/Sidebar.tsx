// M04, the sidebar: the rows pick what is shown beside it. The counts stay at 0 until there are torrents.
import { __, _x, is, raw } from 'forge';
import torrents from '../../icons/torrents.svg';
import downloading from '../../icons/downloading.svg';
import completed from '../../icons/completed.svg';
import active from '../../icons/active.svg';
import inactive from '../../icons/inactive.svg';
import label from '../../icons/label.svg';
import feeds from '../../icons/feeds.svg';
import search from '../../icons/search.svg';
import { FeedMenu, TorrentMenu } from './menus.tsx';
import { searchRow, section, sidebar } from './view.ts';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <view class="m04-side" visible={sidebar}>
      <view class="m04-list">
        <radio row group={section} value="search" icon={search} visible={searchRow}>{__('Search the web')}</radio>
        <view class="m04-group" contextMenu={<TorrentMenu />}>
          <radio row group={section} value="all" icon={torrents} count={raw('0')}>{_x('All', 'torrents')}</radio>
          <view class="m04-child">
            <radio row group={section} value="downloading" icon={downloading} count={raw('0')}>{_x('Downloading', 'torrents')}</radio>
            <radio row group={section} value="completed" icon={completed} count={raw('0')}>{_x('Completed', 'torrents')}</radio>
            <radio row group={section} value="active" icon={active} count={raw('0')}>{_x('Active', 'torrents')}</radio>
            <radio row group={section} value="inactive" icon={inactive} count={raw('0')}>{_x('Inactive', 'torrents')}</radio>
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
