// The right-click menus of the sidebar (M15) and of the status bar (M14).
import { __, _x, choice, is, raw, state } from 'forge';
import {
  openAddTorrent, openFeed, openFeedRules, openNewLabel, openProperties, openRemove, openTransferBar,
} from './view.ts';

const off = state(false);

// Only the items of the torrent menu (M06) that open a window; the rest comes with the list.
export function TorrentMenu() {
  return (
    <menu>
      <item onClick={openAddTorrent}>{__('Add torrent...')}</item>
      <item onClick={openFeed}>{__('Add feed...')}</item>
      <separator />
      <item onClick={openNewLabel}>{__('New label...')}</item>
      <item onClick={openTransferBar}>{__('Show the floating &transfer bar')}</item>
      <item onClick={openRemove}>{_x('&Remove', 'action')}</item>
      <separator />
      <item onClick={openProperties}>{__('Propert&ies')}</item>
    </menu>
  );
}

// No feed can be picked yet, so only adding one and the rules work.
export function FeedMenu() {
  return (
    <menu>
      <item onClick={openAddTorrent}>{__('Add torrent...')}</item>
      <item onClick={openFeed}>{__('Add feed...')}</item>
      <separator />
      <item onClick={openFeedRules}>{__('Feed rules...')}</item>
      <separator />
      <item enabled={off}>{__('Update the feed')}</item>
      <item enabled={off}>{__('Turn off the feed')}</item>
      <item enabled={off}>{__('Edit the feed...')}</item>
      <item enabled={off}>{__('Delete the feed...')}</item>
      <item enabled={off}>{__('Clear the feed history')}</item>
    </menu>
  );
}

const down = choice('0', { save: 'quickDownLimit' });
const up = choice('0', { save: 'quickUpLimit' });
const speeds = [25, 40, 45, 50, 55, 60, 75, 100, 150, 200, 250, 500, 750, 1000];

function LimitMenu({ limit }) {
  return (
    <menu>
      <item checked={is(limit, '0')}>{_x('Unlimited', 'speed')}</item>
      <separator />
      {speeds.map((speed) => <item checked={is(limit, `${speed}`)}>{raw(`${speed} kB/s`)}</item>)}
    </menu>
  );
}

export const DownMenu = () => <LimitMenu limit={down} />;
export const UpMenu = () => <LimitMenu limit={up} />;
