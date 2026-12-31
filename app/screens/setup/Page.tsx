// The frame of a page of the setup: the band with its title, the content, a line and the buttons.
import { __ } from 'forge';
import logo from '../../icons/ftorrent.svg';

export function Header({ title, subtitle }: { title: unknown; subtitle?: unknown }) {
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

// `buttons` go before Cancel; Back is the first of them when the page has one. With nothing left to cancel, `done`, the
// only button closes the window. `cancelWhen` is a state that Cancel follows.
export default function Page({ id, title, subtitle, buttons, done, cancelWhen, children }: { id: string; title: unknown; subtitle?: unknown; buttons?: unknown; done?: boolean; cancelWhen?: unknown; children: unknown }) {
  return (
    <step id={id}>
      <Header title={title} subtitle={subtitle} />
      <view class="content">{children}</view>
      <view class="line" />
      <view class="footer">
        <view class="space" />
        {buttons}
        <only windows>
          <view class="apart" />
        </only>
        {done ? <button class="action" primary cancel onClick={quit}>Close</button> : <button class="action" cancel enabled={cancelWhen} onClick={quit}>Cancel</button>}
      </view>
    </step>
  );
}
