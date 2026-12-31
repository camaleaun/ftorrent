// D09, About: the icon, the version, the licence and the project page.
import { __, _x, closeWindow, raw, sprintf } from 'forge';
import app from '../../package.json' with { type: 'json' };
import logo from '../../icons/ftorrent.svg';
import './About.css';

// The same as the title of the main window.
const VERSION = app.version.split('-')[0];

export default function About() {
  return (
    <window class="d09-window" title={_x('About fTorrent', 'window title')}>
      <view class="d09-head gray-band">
        <icon class="d09-logo" src={logo} />
        <text class="d09-name">{raw('fTorrent')}</text>
        <text>{sprintf(__('Version %s'), VERSION)}</text>
      </view>
      <view class="d09-rule" />
      <view class="d09-body white-pane">
        <text class="d09-text">A small BitTorrent program, made with forge.</text>
        <text class="d09-text">Free and open source, under the MIT licence.</text>
      </view>
      <view class="d09-rule" />
      <view class="d09-footer gray-band">
        <link href="https://github.com/camaleaun/ftorrent">{__('Website')}</link>
        <view class="d09-space" />
        <button class="d09-button" cancel onClick={closeWindow}>Close</button>
      </view>
    </window>
  );
}
