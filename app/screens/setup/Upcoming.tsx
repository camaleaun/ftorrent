// I08 and I09, the installation as it goes and the questions of a computer that has fTorrent: only in the preview.
// In the real installer forge closes the window before it installs and asks these questions itself; when it can hand them
// to the app, the pages leave <only web> and the PreviewWay buttons go away.
import { __, raw, sprintf, state } from 'forge';
import Page from './Page.tsx';

const OLDER = '2.2.0';

// A button that stands for what the computer would answer.
export function PreviewWay({ to, children }: { to: string; children: string }) {
  return <button onClick={goTo(to)}>{raw(`Preview: ${children}`)}</button>;
}

export function Installing({ version }: { version: string }) {
  const fixed = state(false);
  const buttons = [
    <button class="action" enabled={fixed} onClick={goTo('system')}>&amp;Back</button>,
    <button class="action" primary onClick={finish} enabled={fixed}>&amp;Install</button>,
  ];
  return (
    <Page id="installing" title={sprintf(__('fTorrent %s setup'), version)} buttons={buttons} cancelWhen={fixed}>
      <text>Installing...</text>
      <progress class="setup-bar" indeterminate />
      <button onClick={finish}>{raw('Preview: it worked')}</button>
      <PreviewWay to="installFailed">it failed</PreviewWay>
      <PreviewWay to="stillOpen">fTorrent is open</PreviewWay>
    </Page>
  );
}

// The reason is what the system says, in its own words, or that the program is open.
export function InstallFailed({ id, version, reason }: { id: string; version: string; reason: unknown }) {
  const buttons = [
    <button class="action" onClick={goTo('system')}>&amp;Back</button>,
    <button class="action" primary onClick={goTo('installing')}>Try &amp;again</button>,
  ];
  return (
    <Page id={id} title={sprintf(__('fTorrent %s setup'), version)} buttons={buttons}>
      <text class="paragraph">{reason}</text>
    </Page>
  );
}

export function Updating({ version }: { version: string }) {
  const buttons = [
    <button class="action" primary onClick={goTo('installing')}>&amp;Update</button>,
    <button class="action" onClick={openWithoutInstalling}>&amp;Open</button>,
  ];
  return (
    <Page id="updating" title={sprintf(__('Update fTorrent %s to %s?'), OLDER, version)} buttons={buttons}>
      <text class="paragraph">Your downloads stay where they are.</text>
    </Page>
  );
}

export function Installed({ version }: { version: string }) {
  const buttons = [
    <button class="action" onClick={goTo('installing')}>&amp;Reinstall</button>,
    <button class="action" primary onClick={openWithoutInstalling}>&amp;Open</button>,
  ];
  return (
    <Page id="installed" title={sprintf(__('fTorrent %s is already installed'), version)} buttons={buttons}>
      <text class="paragraph">Your downloads stay where they are.</text>
    </Page>
  );
}

export function Removing() {
  return (
    <Page id="removing" title={__('Remove fTorrent?')} buttons={<button class="action" primary onClick={goTo('removed')}>&amp;Remove</button>}>
      <text class="paragraph">Your downloads stay where they are.</text>
      <checkbox checked={state(false)}>Also delete the settings and the list of torrents</checkbox>
    </Page>
  );
}

export function Removed() {
  return (
    <Page id="removed" title={__('fTorrent was removed')} done>
      <text class="paragraph">The firewall exception was not removed, because it needs an administrator.</text>
    </Page>
  );
}
