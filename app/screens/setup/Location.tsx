// I06, where the program goes: a page of the Windows installer.
// The installer of forge does not take these choices yet. So the Windows page says what it does, with nothing to change,
// and the preview has the page as it will be.
import { __, chooseFolder, state } from 'forge';
import Page from './Page.tsx';
import './Options.css';

// The states are made inside the components, so that a system that leaves one out does not carry them.
function Choices() {
  const folder = state('C:\\Program Files\\fTorrent');
  return (
    <view class="setup-groups">
      <group class="setup-group" title={__('Program folder')}>
        <text>Install in:</text>
        <view class="setup-pair">
          <input class="setup-folder" value={folder} />
          <button class="action" onClick={chooseFolder(folder)}>Browse...</button>
        </view>
      </group>
      <checkbox checked={state(true)}>Add to the Start menu</checkbox>
      <checkbox checked={state(true)}>Add a desktop icon</checkbox>
      <checkbox checked={state(true)}>Create a Quick Launch shortcut</checkbox>
    </view>
  );
}

function Facts() {
  const [ticked, fixed] = [state(true), state(false)];
  return (
    <view class="setup-groups">
      <group class="setup-group" title={__('Program folder')}>
        <text class="setup-note">fTorrent goes to the folder of the programs of this computer, for everyone who uses it.</text>
      </group>
      <checkbox checked={ticked} enabled={fixed}>Add to the Start menu</checkbox>
      <checkbox checked={ticked} enabled={fixed}>Add a desktop icon</checkbox>
    </view>
  );
}

export default function Location() {
  const buttons = [
    <button class="action" onClick={back}>&amp;Back</button>,
    <button class="action" primary onClick={next}>&amp;Next</button>,
  ];
  return (
    <Page id="location" title={__('Where to install')} buttons={buttons}>
      <only web>
        <Choices />
      </only>
      <only windows>
        <Facts />
      </only>
    </Page>
  );
}
