// I07, what the program changes in the system. The last page: its button installs, or finishes the first run.
import { __, state } from 'forge';
import { autostart, isDefault } from '../settings.ts';
import Page from './Page.tsx';
import './Options.css';

// What the Windows installer does, with nothing to change yet: it always adds the exception. The other two are not bound to
// the settings, which there would be stored at the click, even before a Cancel, and name the downloaded file.
function Facts() {
  const [ticked, fixed] = [state(true), state(false)];
  return (
    <view class="setup-groups">
      <group class="setup-group" title={__('Windows options')}>
        <checkbox checked={ticked} enabled={fixed}>Allow incoming connections in the Windows firewall (asks for an administrator)</checkbox>
      </group>
      <group class="setup-group" title={__('System')}>
        <checkbox checked={fixed} enabled={fixed}>Start with the computer</checkbox>
        <checkbox checked={fixed} enabled={fixed}>Open torrent files and magnet links with fTorrent</checkbox>
        <text class="setup-note">You can change these options later in the preferences.</text>
      </group>
    </view>
  );
}

export default function System() {
  const buttons = [
    <button class="action" onClick={back}>&amp;Back</button>,
    <only windows>
      <button class="action" primary onClick={finish}>&amp;Install</button>
    </only>,
    <only web>
      <button class="action" primary onClick={goTo('installing')}>&amp;Install</button>
    </only>,
    <except windows web>
      <button class="action" primary onClick={finish}>&amp;Finish</button>
    </except>,
  ];
  return (
    <Page id="system" title={__('System options')} buttons={buttons}>
      <view class="setup-groups">
        <only web>
          <group class="setup-group" title={__('Windows options')}>
            <FirewallChoice />
          </group>
        </only>
        <only windows>
          <Facts />
        </only>
        <except windows>
          <group class="setup-group" title={__('System')}>
            <checkbox checked={autostart}>Start with the computer</checkbox>
            <checkbox checked={isDefault}>Open torrent files and magnet links with fTorrent</checkbox>
            <only web>
              <SearchFiles />
            </only>
            <text class="setup-note">You can change these options later in the preferences.</text>
          </group>
        </except>
      </view>
    </Page>
  );
}

function FirewallChoice() {
  return <checkbox checked={state(true)}>Allow incoming connections in the Windows firewall (asks for an administrator)</checkbox>;
}

function SearchFiles() {
  return <checkbox checked={state(false)}>Open .btsearch files with fTorrent</checkbox>;
}
