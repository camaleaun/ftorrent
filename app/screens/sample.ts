// What the browser preview shows in place of the program behind the screens (native/simulation.cpp): its three invented
// torrents as they are when the app opens, with the first one picked so that every tab has something. Nothing of this
// goes into the app, and a final version has none. The names are made up, the hosts end in .invalid and the addresses
// are the ones reserved for documentation.
import pkg from '../package.json' with { type: 'json' };

export const version = pkg.version.split('-')[0];
export const samples = pkg.version.includes('-rc');

const tracker = 'https://tracker.example.invalid/announce';
const rows = {
  torrents: [
    { id: 'a', cells: ['Made-up sample Alpha.bin', '1', '1.20 GB', '35.5%', 'downloading', '', '36 (796)', '2 (303)', '1.4 MB/s', '12.0 kB/s', ['time', 8, 40], '4.1 MB', '0.009', '36.354', '', '2026-12-31 09:00', ''] },
    { id: 'c', cells: ['Made-up sample Gamma.bin', '2', '700 MB', '12.0%', 'queued', '', '', '', '', '', '', '0 B', '0.000', '', '', '2026-12-31 09:20', ''] },
    { id: 'b', cells: ['Made-up sample Beta', '', '24.0 MB', '100.0%', 'finished', '', '', '', '', '', '', '6.0 MB', '0.250', '', '', '2026-12-30 18:12', '2026-12-30 18:15'] },
  ],
  trackers: [
    { id: 'dht', cells: ['[DHT]', 'working', '', '', '', ''] },
    { id: 'local', cells: ['local', 'working', '', '', '', ''] },
    { id: 'exchange', cells: ['exchange', 'working', '', '', '', ''] },
    { id: 'tracker', cells: [tracker, 'working', '27:14', '796', '303', '12'] },
  ],
  peers: [
    { id: 'p1', cells: ['192.0.2.10', 'SampleClient 1.0', 'D', '100.0', '900 kB/s', '', '4', '', '310 MB', ''] },
    { id: 'p2', cells: ['198.51.100.7', 'ExamplePeer 0.3', 'DU', '62.1', '533 kB/s', '12.0 kB/s', '2', '4.1 MB', '126 MB', '1.1 MB/s'] },
  ],
  pieces: [
    { id: 'i120', cells: ['120', '1.00 MB', '64', '75.0%', '48', '36', 'fast'] },
    { id: 'i121', cells: ['121', '1.00 MB', '64', '20.3%', '13', '35', 'slow'] },
  ],
  files: [
    { id: 'n0', cells: ['Made-up sample Alpha.bin', '1.20 GB', '436 MB', '35.5', '1229', '35.5%', 'normal'] },
  ],
};
const texts = {
  countAll: '3', countDownloading: '2', countCompleted: '1', countActive: '1', countInactive: '2',
  done: '35.5%', availability: '36.354', timeElapsed: ['time', 5, 2], timeLeft: ['time', 8, 40],
  downloaded: '436 MB', uploaded: '4.1 MB', discarded: '0 B', downSpeed: '1.4 MB/s', upSpeed: '12.0 kB/s',
  connectedSeeds: ['known', 36, 796], connectedPeers: ['known', 2, 303],
  folder: '~/Downloads', totalSize: '1.20 GB', identifier: '0000000000000000000000000000000000000001',
  comment: 'Invented example, nothing to download.',
};

export const sampleRows = (name: keyof typeof rows) => (samples ? rows[name] : []);
export const sampleText = (name: keyof typeof texts) => (samples ? texts[name] : '');
