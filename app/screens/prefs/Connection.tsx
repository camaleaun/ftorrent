// P04, Connection (docs/rea/preferences.md).
import { __, _x, choice, invalid, is, not, raw, state } from 'forge';
import Frame from './Frame.tsx';
import { range } from './range.ts';
import './Connection.css';

const port = state(0, { min: 0, max: 65535, save: 'listenPort' });
const upnp = state(true, { save: 'upnp' });
const natPmp = state(true, { save: 'natPmp' });
const randomPort = state(false, { save: 'randomPort' });
const firewall = state(true, { save: 'firewallRule' });

const proxy = choice('none', { save: 'proxyType' });
const proxyPort = state(8080, { min: 1, max: 65535, save: 'proxyPort' });
const signIn = state(false, { save: 'proxySignIn' });
const lookupNames = state(false, { save: 'proxyLookup' });
const proxyPeers = state(false, { save: 'proxyPeers' });
const noLocalLookup = state(false, { save: 'proxyNoLocalDns' });
const noLeaks = state(false, { save: 'proxyNoLeaks' });
const refuseOthers = state(false, { save: 'proxyRefuseOthers' });

// Typed text is not stored yet, and the password is not hidden yet.
const address = state('');
const user = state('');
const password = state('');

// For what nothing does yet.
const later = state(false);

export const title = __('Connection');

export default function Connection() {
  return (
    <Frame title={title}>
      <group class="pf-group" title={__('Incoming connections')}>
        <view class="pf-row">
          <text>Port:</text>
          <input class="pf-number" value={port} />
          <button enabled={later}>Choose another port</button>
        </view>
        <text class="pf-error" visible={invalid(port)}>{range(0, 65535)}</text>
        <view class="pf-cols">
          <view class="pf-col">
            <checkbox checked={upnp}>Open the port with UPnP</checkbox>
            <checkbox checked={natPmp}>Open the port with NAT-PMP</checkbox>
          </view>
          <view class="pf-col">
            <checkbox checked={randomPort}>Use a different port each time</checkbox>
            <only windows web>
              <checkbox checked={firewall}>Allow in the Windows firewall</checkbox>
            </only>
          </view>
        </view>
      </group>
      <view class="pf-row p04-type">
        <text>Type:</text>
        <select group={proxy} class="p04-list">
          <option value="none">{_x('None', 'proxy')}</option>
          <option value="socks4">{raw('Socks4')}</option>
          <option value="socks5">{raw('Socks5')}</option>
          <option value="https">{raw('HTTPS')}</option>
          <option value="http">{raw('HTTP')}</option>
        </select>
      </view>
      <group class="pf-group" title={__('Proxy')} enabled={not(is(proxy, 'none'))}>
        <view class="pf-row">
          <text>Address:</text>
          <input class="pf-fill" value={address} />
          <text>Port:</text>
          <input class="pf-number" value={proxyPort} />
        </view>
        <text class="pf-error" visible={invalid(proxyPort)}>{range(1, 65535)}</text>
        <checkbox checked={signIn}>Sign in to the proxy</checkbox>
        <view class="pf-row">
          <text>User:</text>
          <input class="pf-fill" value={user} enabled={signIn} />
        </view>
        <view class="pf-row">
          <text>Password:</text>
          <input class="pf-fill" value={password} enabled={signIn} />
        </view>
        <view class="pf-cols">
          <view class="pf-col">
            <checkbox checked={lookupNames}>Look up names through the proxy</checkbox>
          </view>
          <view class="pf-col">
            <checkbox checked={proxyPeers}>Connect to peers through the proxy</checkbox>
          </view>
        </view>
      </group>
      <group class="pf-group" title={__('Privacy with the proxy')} enabled={not(is(proxy, 'none'))}>
        <checkbox checked={noLocalLookup}>Never look up names on this computer</checkbox>
        <checkbox checked={noLeaks}>Turn off what could identify you</checkbox>
        <checkbox checked={refuseOthers}>Refuse connections that the proxy cannot carry</checkbox>
      </group>
    </Frame>
  );
}
