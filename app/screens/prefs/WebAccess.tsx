// P10, Web access (docs/rea/preferences.md). Nothing listens yet.
import { __, _x, invalid, sprintf, state } from 'forge';
import Frame from './Frame.tsx';
import './WebAccess.css';

const allow = state(false, { save: 'webAccess' });
const user = state('admin');
const password = state('');
const guest = state(false, { save: 'webGuest' });
const guestName = state('guest');
const otherPort = state(false, { save: 'webOtherPort' });
const port = state(8080, { min: 1, max: 65535, save: 'webPort' });
const addresses = state('');

export const title = _x('Web access', 'page');

export default function WebAccess() {
  return (
    <Frame title={title}>
      <checkbox checked={allow}>Allow control from a web browser</checkbox>
      <group class="box" title={__('Sign in')} enabled={allow}>
        <view class="p10-row">
          <text class="p10-label">User:</text>
          <input class="p10-input" value={user} />
        </view>
        <view class="p10-row">
          <text class="p10-label">Password:</text>
          <input class="p10-input" value={password} />
        </view>
        <view class="p10-row">
          <checkbox checked={guest}>Guest account, only to look:</checkbox>
          <input class="p10-input" value={guestName} enabled={guest} />
        </view>
      </group>
      <group class="box" title={__('Access')} enabled={allow}>
        <view class="p10-row">
          <checkbox checked={otherPort}>Use another port:</checkbox>
          <input class="p10-number" value={port} enabled={otherPort} />
        </view>
        <text class="p10-note" visible={invalid(port)}>{sprintf(__('Type a whole number from %d to %d.'), 1, 65535)}</text>
        <text class="p10-note">Only from these addresses (separated by commas):</text>
        <input value={addresses} />
      </group>
      <text class="p10-note">Anyone on your network can try to sign in. Do not open this port to the internet.</text>
    </Frame>
  );
}
