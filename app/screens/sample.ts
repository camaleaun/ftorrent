// Two invented torrents, so the list, the menu and the detail tabs have something to show before there is an
// engine. Only release candidates carry them: in a final version this list is empty. Nothing here exists: the
// names are made up, the hosts end in .invalid and the addresses are the ones reserved for documentation.
import pkg from '../package.json' with { type: 'json' };

export const version = pkg.version.split('-')[0];

const all = [
  {
    id: 'a', state: 'downloading', name: 'Made-up sample Alpha.bin', queue: '1',
    size: '1.20 GB', done: '35.5%', progress: 0.355, seeds: '36 (796)', peers: '2 (303)',
    down: '1.4 MB/s', up: '12.0 kB/s', left: [8, 40], uploaded: '4.1 MB', ratio: '0.009', availability: '36.354',
    added: '2026-12-31 09:00', completed: '',
    folder: '~/Downloads', identifier: '0000000000000000000000000000000000000001', comment: 'Invented example, nothing to download.',
    elapsed: [5, 2], downloaded: '436 MB', discarded: '0 B', connected: ['36', '796'], connectedPeers: ['2', '303'],
    peerList: [
      ['192.0.2.10', 'SampleClient 1.0', 'D', '100.0', '900 kB/s', '', '4', '', '310 MB', ''],
      ['198.51.100.7', 'ExamplePeer 0.3', 'DU', '62.1', '533 kB/s', '12.0 kB/s', '2', '4.1 MB', '126 MB', '1.1 MB/s'],
    ],
    pieceList: [
      ['120', '1.00 MB', '64', '75.0%', '48', '36', 'fast'],
      ['121', '1.00 MB', '64', '20.3%', '13', '35', 'slow'],
    ],
    fileList: [
      ['Made-up sample Alpha.bin', '1.20 GB', '436 MB', '35.5', '1229', '35.5%'],
    ],
  },
  {
    id: 'b', state: 'finished', name: 'Made-up sample Beta', queue: '',
    size: '24.0 MB', done: '100.0%', progress: 1, seeds: '', peers: '',
    down: '', up: '', left: null, uploaded: '6.0 MB', ratio: '0.250', availability: '',
    added: '2026-12-30 18:12', completed: '2026-12-30 18:15',
    folder: '~/Downloads/Made-up sample Beta', identifier: '0000000000000000000000000000000000000002', comment: '',
    elapsed: [3, 4], downloaded: '24.0 MB', discarded: '0 B', connected: ['0', '12'], connectedPeers: ['0', '3'],
    peerList: [],
    pieceList: [],
    fileList: [
      ['Made-up sample Beta/notes.txt', '4.0 MB', '4.0 MB', '100.0', '4', '100.0%'],
      ['Made-up sample Beta/data.bin', '20.0 MB', '20.0 MB', '100.0', '20', '100.0%'],
    ],
  },
];

export const samples = pkg.version.includes('-rc') ? all : [];
export type Sample = (typeof all)[number];
