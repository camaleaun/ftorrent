// What the main window shows, and the windows it opens.
import { choice, is, not, openWindow, state } from 'forge';
import { samples } from '../sample.ts';

// The row picked in the sidebar and the detail tab. Not saved: the app opens on All and General.
export const section = choice('all');
export const tab = choice('general');

// The row picked in the torrent list. 'none' is no row.
export const torrent = choice('none');
export const picked = not(is(torrent, 'none'));
export const off = state(false);
// On while the picked torrent is in that state. Without the samples no row has it.
const whenPicked = (of: string) => {
  const sample = samples.find((one) => one.state === of);
  return sample ? is(torrent, sample.id) : off;
};
export const canStart = whenPicked('finished');
export const canPause = whenPicked('downloading');

export const toolbar = state(true, { save: 'showToolbar' });
export const details = state(true, { save: 'showDetails' });
export const statusBar = state(true, { save: 'showStatusBar' });
export const sidebar = state(true, { save: 'showSidebar' });
export const searchRow = state(false, { save: 'showSearchPane' });

// Named, one each: a handler takes the name of its function.
export const openAddTorrent = () => openWindow('add');
export const openAddLink = () => openWindow('addLink');
export const openFeed = () => openWindow('feed');
export const openCreateTorrent = () => openWindow('create');
export const openPreferences = () => openWindow('preferences');
export const openFeedRules = () => openWindow('feedRules');
export const openSpeedGuide = () => openWindow('speedGuide');
export const openStatistics = () => openWindow('statistics');
export const openAbout = () => openWindow('about');
export const openMessages = () => openWindow('messages');
export const openNewLabel = () => openWindow('newLabel');
export const openRemove = () => openWindow('confirmRemove');
export const openTransferBar = () => openWindow('transferBar');
export const openProperties = () => openWindow('properties');
export const openQuit = () => openWindow('quit');
