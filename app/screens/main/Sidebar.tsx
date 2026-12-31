// M04, the sidebar: the rows pick what is shown beside it. The counts are those of the samples.
import { __, _x, is, raw } from 'forge';
import torrents from '../../icons/torrents.svg';
import downloading from '../../icons/downloading.svg';
import completed from '../../icons/completed.svg';
import active from '../../icons/active.svg';
import inactive from '../../icons/inactive.svg';
import label from '../../icons/label.svg';
import feeds from '../../icons/feeds.svg';
import search from '../../icons/search.svg';
import { FeedMenu, SidebarTorrentMenu } from './menus.tsx';
import { samples } from '../sample.ts';
import { searchRow, section, sidebar } from './view.ts';
import './Sidebar.css';

const count = (...states: string[]) => raw(`${samples.filter((one) => states.includes(one.state)).length}`);

export default function Sidebar() {
  return (
    <view class="m04-side" visible={sidebar}>
      <view class="m04-list">
        <radio row group={section} value="search" icon={search} visible={searchRow}>{__('Search the web')}</radio>
        <view class="m04-group" contextMenu={<SidebarTorrentMenu />}>
          <radio row group={section} value="all" icon={torrents} count={count('downloading', 'finished')}>{_x('All', 'torrents')}</radio>
          <view class="m04-child">
            <radio row group={section} value="downloading" icon={downloading} count={count('downloading')}>{_x('Downloading', 'torrents')}</radio>
            <radio row group={section} value="completed" icon={completed} count={count('finished')}>{_x('Completed', 'torrents')}</radio>
            <radio row group={section} value="active" icon={active} count={count('downloading')}>{_x('Active', 'torrents')}</radio>
            <radio row group={section} value="inactive" icon={inactive} count={count('finished')}>{_x('Inactive', 'torrents')}</radio>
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
