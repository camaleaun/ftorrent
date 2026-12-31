// The pages of the preferences, in the order of the list: one file each.
import { choice } from 'forge';
import General, { title as generalTitle } from './General.tsx';
import Interface, { title as interfaceTitle } from './Interface.tsx';
import Folders, { title as foldersTitle } from './Folders.tsx';
import Connection, { title as connectionTitle } from './Connection.tsx';
import Bandwidth, { title as bandwidthTitle } from './Bandwidth.tsx';
import BitTorrent, { title as bitTorrentTitle } from './BitTorrent.tsx';
import TransferCap, { title as transferCapTitle } from './TransferCap.tsx';
import Queue, { title as queueTitle } from './Queue.tsx';
import Scheduler, { title as schedulerTitle } from './Scheduler.tsx';
import WebAccess, { title as webAccessTitle } from './WebAccess.tsx';
import Playback, { title as playbackTitle } from './Playback.tsx';
import Advanced, { title as advancedTitle } from './Advanced.tsx';
import InterfaceExtras, { title as interfaceExtrasTitle } from './InterfaceExtras.tsx';
import DiskCache, { title as diskCacheTitle } from './DiskCache.tsx';
import RunProgram, { title as runProgramTitle } from './RunProgram.tsx';

// The page on screen. Not saved: picking one is not a change to apply.
export const page = choice('general');

export const pages = [
  { id: 'general', title: generalTitle, Page: General },
  { id: 'interface', title: interfaceTitle, Page: Interface },
  { id: 'folders', title: foldersTitle, Page: Folders },
  { id: 'connection', title: connectionTitle, Page: Connection },
  { id: 'bandwidth', title: bandwidthTitle, Page: Bandwidth },
  { id: 'bitTorrent', title: bitTorrentTitle, Page: BitTorrent },
  { id: 'transferCap', title: transferCapTitle, Page: TransferCap },
  { id: 'queue', title: queueTitle, Page: Queue },
  { id: 'scheduler', title: schedulerTitle, Page: Scheduler },
  { id: 'webAccess', title: webAccessTitle, Page: WebAccess },
  { id: 'playback', title: playbackTitle, Page: Playback },
  { id: 'advanced', title: advancedTitle, Page: Advanced },
  { id: 'interfaceExtras', title: interfaceExtrasTitle, Page: InterfaceExtras, sub: true },
  { id: 'diskCache', title: diskCacheTitle, Page: DiskCache, sub: true },
  { id: 'runProgram', title: runProgramTitle, Page: RunProgram, sub: true },
];
