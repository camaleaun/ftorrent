// What the main window shows, and the windows it opens.
import { call, choice, openWindow, programFlag, state, when } from 'forge';
import { askRemoveTorrents } from '../prefs/Interface.tsx';
import { samples } from '../sample.ts';

// The row picked in the sidebar and the detail tab. Not saved: the app opens on All and General.
export const section = choice('all');
export const tab = choice('general');

// What the program behind the screens (native/simulation.cpp) says of the torrents and of the picked one.
export const hasTorrents = programFlag('hasTorrents', { preview: samples });
export const hasPick = programFlag('hasPick', { preview: samples });
export const hasPeers = programFlag('hasPeers', { preview: samples });
export const canStart = programFlag('canStart');
export const canPause = programFlag('canPause', { preview: samples });
export const canStop = programFlag('canStop', { preview: samples });
export const canMoveUp = programFlag('canMoveUp');
export const canMoveDown = programFlag('canMoveDown', { preview: samples });
// For what does nothing yet.
export const off = state(false);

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
export const openTransferBar = () => openWindow('transferBar');
export const openProperties = () => openWindow('properties');
export const openQuit = () => openWindow('quit');

// What the program is asked to do with the picked torrent.
export const start = call('start');
export const pause = call('pause');
export const stop = call('stop');
export const moveUp = call('moveUp');
export const moveDown = call('moveDown');

// Removing is about the torrent picked now, even if another is picked while the question is open. The condition is made
// here, out of the handler: a call() written inside one is done right there, whatever the condition says.
const askOrRemove = when(askRemoveTorrents, () => openWindow('confirmRemove'), call('remove'));
export const removeTorrent = () => {
  call('askRemove');
  askOrRemove();
};
