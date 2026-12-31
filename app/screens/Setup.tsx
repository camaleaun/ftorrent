// The first run: the language, the welcome and the warning about who sells the free program.
// On Windows these are the installer; on macOS and Linux they show once, before the app, and end with the system options.
import { __, sprintf } from 'forge';
import app from '../package.json' with { type: 'json' };
import Page, { Header } from './setup/Page.tsx';
import Licence from './setup/Licence.tsx';
import Location from './setup/Location.tsx';
import System from './setup/System.tsx';
import { Installed, Installing, InstallFailed, PreviewWay, Removed, Removing, Updating } from './setup/Upcoming.tsx';
import './Setup.css';

// What people read: the release candidate suffix stays in the file names.
const VERSION = app.version.split('-')[0];

function Language() {
  return (
    <step id="language" title={__('fTorrent language')} width={404} height={144}>
      <view class="language">
        <text>Please choose your language</text>
        <select language />
        <progress source="language-download" />
        <text when="language-downloading">Getting the translation...</text>
        <text class="failed" when="language-failed">The language could not be downloaded. Try again?</text>
        <view class="ways" when="language-failed">
          <button onClick={retryLanguage}>Try &amp;again</button>
          <button onClick={useEnglish}>Continue in &amp;English</button>
        </view>
        <view class="space" />
        <view class="buttons">
          <button class="action" primary waitsForDownload onClick={next}>OK</button>
          <view class="apart" />
          <button class="action" cancel onClick={quit}>Cancel</button>
        </view>
      </view>
    </step>
  );
}

function Welcome() {
  return (
    <step id="welcome" title={sprintf(__('Welcome to fTorrent %s'), VERSION)}>
      <Header title={__('Welcome')} />
      <view class="content">
        <text class="paragraph">{sprintf(__('fTorrent %s is ready. A few choices and you can start.'), VERSION)}</text>
        <text class="paragraph">Choose Next to see the options, or Cancel to leave everything as it is.</text>
        <only web>
          <PreviewWay to="updating">an older version is installed</PreviewWay>
          <PreviewWay to="installed">this version is installed</PreviewWay>
          <PreviewWay to="removing">fTorrent is being removed</PreviewWay>
        </only>
      </view>
      <view class="line" />
      <view class="footer">
        <only windows>
          <button onClick={openWithoutInstalling}>&amp;Open without installing</button>
        </only>
        <view class="space" />
        <button class="action" primary onClick={next}>&amp;Next</button>
        <only windows>
          <view class="apart" />
        </only>
        <button class="action" cancel onClick={quit}>Cancel</button>
      </view>
    </step>
  );
}

function Warning() {
  const buttons = [
    <button class="action" onClick={back}>&amp;Back</button>,
    <button class="action" primary onClick={next}>&amp;Next</button>,
  ];
  return (
    <Page id="warning" title={__('fTorrent is free')} subtitle={__('A project with open source code')} buttons={buttons}>
      <text class="paragraph">fTorrent costs nothing. If someone asked you to pay for it, or if this file came from another site, get it again from the project page.</text>
      <link href="https://github.com/camaleaun/ftorrent">Open the project page</link>
    </Page>
  );
}

export default function Setup() {
  return (
    <window class="setup" title={sprintf(__('fTorrent %s setup'), VERSION)}>
      <only windows>
        <confirmClose yes={__('&Yes')} no={__('&No')}>{__('Leave the setup? Nothing was installed.')}</confirmClose>
      </only>
      <except windows>
        <confirmClose yes={__('&Yes')} no={__('&No')}>{__('Leave now? fTorrent will ask again next time.')}</confirmClose>
      </except>
      <steps>
        <Language />
        <Welcome />
        <Warning />
        <Licence />
        <only windows web>
          <Location />
        </only>
        <System />
        <only web>
          <Installing version={VERSION} />
          <InstallFailed id="installFailed" version={VERSION} reason={sprintf(__('fTorrent could not be installed: %s'), 'Access is denied.')} />
          <InstallFailed id="stillOpen" version={VERSION} reason={__('fTorrent is open. Close it and try again.')} />
          <Updating version={VERSION} />
          <Installed version={VERSION} />
          <Removing />
          <Removed />
        </only>
      </steps>
    </window>
  );
}
