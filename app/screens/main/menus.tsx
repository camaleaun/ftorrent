// The right-click menus of the sidebar (M15) and of the status bar (M14).
import { __, _x, choice, is, raw } from 'forge';
import {
  canMoveDown, canMoveUp, canPause, canStart, canStop, hasPick, moveDown, moveUp, off, openAddTorrent, openFeed,
  openFeedRules, openNewLabel, openProperties, openTransferBar, pause, removeTorrent, start, stop,
} from './view.ts';

// M06, the menu of a torrent (docs/rea/main-window.md, Context menu of a torrent). What needs the engine or a
// window of the system is disabled; the rest is as the program says of the picked torrent.
const priority = choice('normal');
const rowDown = choice('0');
const rowUp = choice('0');

function TorrentItems() {
  return (
    <>
      <item enabled={off}>{_x('&Open', 'action')}</item>
      <item enabled={off}>{__('Open &folder')}</item>
      <separator />
      <item enabled={off}>{__('Copy &magnet link')}</item>
      <item enabled={off}>{__('Op&en the web page')}</item>
      <separator />
      <item enabled={off}>{__('Start no&w')}</item>
      <item enabled={canStart} onClick={start}>{_x('&Start', 'action')}</item>
      <item enabled={canPause} onClick={pause}>{_x('&Pause', 'action')}</item>
      <item enabled={canStop} onClick={stop}>{_x('S&top', 'action')}</item>
      <separator />
      <item enabled={canMoveUp} onClick={moveUp}>{__('Move &up')}</item>
      <item enabled={canMoveDown} onClick={moveDown}>{__('Move dow&n')}</item>
      <menu title={_x('&Label', 'action')}>
        <item enabled={hasPick} onClick={openNewLabel}>{__('New label...')}</item>
      </menu>
      <separator />
      <menu title={__('&Bandwidth')}>
        <item enabled={off} checked={is(priority, 'high')}>{_x('&High', 'priority')}</item>
        <item enabled={off} checked={is(priority, 'normal')}>{_x('&Normal', 'priority')}</item>
        <item enabled={off} checked={is(priority, 'low')}>{_x('&Low', 'priority')}</item>
        <separator />
        <LimitMenu limit={rowDown} title={__('&Download limit')} />
        <LimitMenu limit={rowUp} title={__('&Upload limit')} />
      </menu>
      <separator />
      <item enabled={hasPick} onClick={removeTorrent}>{_x('&Remove', 'action')}</item>
      <menu title={__('Remove &and')}>
        <item enabled={off}>{__('Delete the &torrent file')}</item>
        <item enabled={off}>{__('Delete &both the torrent file and the data')}</item>
        <item enabled={off}>{__('Delete the &data')}</item>
      </menu>
      <separator />
      <item enabled={off}>{__('&Check data again')}</item>
      <menu title={__('Ad&vanced')}>
        <item enabled={off}>{__('Clear the &bans')}</item>
        <item enabled={off}>{__('Clear the &peers')}</item>
        <item enabled={off}>{__('Change the &folder...')}</item>
        <item onClick={openTransferBar}>{__('Show the floating &transfer bar')}</item>
      </menu>
      <separator />
      <item enabled={off}>{__('Update trac&ker')}</item>
      <separator />
      <item enabled={hasPick} onClick={openProperties}>{__('Propert&ies')}</item>
    </>
  );
}

export function TorrentMenu() {
  return (
    <menu>
      <TorrentItems />
    </menu>
  );
}

// M15, the Torrents and Labels rows of the sidebar: adding, then the menu of a torrent.
export function SidebarTorrentMenu() {
  return (
    <menu>
      <item onClick={openAddTorrent}>{__('Add torrent...')}</item>
      <item onClick={openFeed}>{__('Add feed...')}</item>
      <separator />
      <TorrentItems />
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

// Nothing limits the speed yet, so the values are off.
function LimitMenu({ limit, title }) {
  return (
    <menu title={title}>
      <item enabled={off} checked={is(limit, '0')}>{_x('Unlimited', 'speed')}</item>
      <separator />
      {speeds.map((speed) => <item enabled={off} checked={is(limit, `${speed}`)}>{raw(`${speed} kB/s`)}</item>)}
    </menu>
  );
}

export const DownMenu = () => <LimitMenu limit={down} />;
export const UpMenu = () => <LimitMenu limit={up} />;
