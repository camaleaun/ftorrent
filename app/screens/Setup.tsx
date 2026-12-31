// The first run: the language, the welcome and the warning about who sells the free program.
// On Windows these are the installer; on macOS and Linux they show once, before the app, and end with the system options.
import { __, sprintf, state } from 'forge';
import app from '../package.json' with { type: 'json' };
import logo from '../icons/ftorrent.svg';
import './Setup.css';

// What people read: the release candidate suffix stays in the file names.
const VERSION = app.version.split('-')[0];

// What the person chooses for this computer: off until asked for.
const autostart = state(false, { save: 'startWithSystem', autostart: true });
const isDefault = state(false, { save: 'isDefault', associate: true });

function Header({ title, subtitle }: { title: unknown; subtitle?: unknown }) {
  return (
    <view class="header">
      <view class="titles">
        <text class="title">{title}</text>
        {subtitle ? <view class="subtitle-box"><text class="subtitle">{subtitle}</text></view> : null}
      </view>
      <icon class="logo" src={logo} />
    </view>
  );
}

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
  return (
    <step id="warning">
      <Header title={__('fTorrent is free')} subtitle={__('A project with open source code')} />
      <view class="content">
        <text class="paragraph">fTorrent costs nothing. If someone asked you to pay for it, or if this file came from another site, get it again from the project page.</text>
        <link href="https://github.com/camaleaun/ftorrent">Open the project page</link>
      </view>
      <view class="line" />
      <view class="footer">
        <view class="space" />
        <button class="action" onClick={back}>&amp;Back</button>
        <only windows>
          <button class="action" primary onClick={finish}>&amp;Install</button>
        </only>
        <except windows>
          <button class="action" primary onClick={next}>&amp;Next</button>
        </except>
        <only windows>
          <view class="apart" />
        </only>
        <button class="action" cancel onClick={quit}>Cancel</button>
      </view>
    </step>
  );
}

// Not on Windows yet: the installer gets these boxes when the generator has them there.
function System() {
  return (
    <step id="system">
      <Header title={__('System')} />
      <view class="content">
        <checkbox checked={autostart}>Start with the computer</checkbox>
        <checkbox checked={isDefault}>Open torrent files and magnet links with fTorrent</checkbox>
      </view>
      <view class="line" />
      <view class="footer">
        <view class="space" />
        <button class="action" onClick={back}>&amp;Back</button>
        <button class="action" primary onClick={finish}>&amp;Finish</button>
        <only windows>
          <view class="apart" />
        </only>
        <button class="action" cancel onClick={quit}>Cancel</button>
      </view>
    </step>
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
        <except windows>
          <System />
        </except>
      </steps>
    </window>
  );
}
