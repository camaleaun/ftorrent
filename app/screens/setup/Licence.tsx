// I05, the licence: the LICENSE file as it is, never translated.
import { readFileSync } from 'node:fs';
import { __, raw } from 'forge';
import Page from './Page.tsx';
import './Licence.css';

// The lines of a paragraph are joined: the window wraps them to its own width.
const paragraphs = readFileSync(new URL('../../../LICENSE', import.meta.url), 'utf8').trim()
  .split(/(?:\r?\n){2,}/).map((paragraph) => paragraph.replace(/\s+/g, ' '));

export default function Licence() {
  const buttons = [
    <button class="action" onClick={back}>&amp;Back</button>,
    <button class="action" primary onClick={next}>I &amp;accept</button>,
  ];
  return (
    <Page id="licence" title={__('Licence')} subtitle={__('Please read the licence before you go on.')} buttons={buttons}>
      <view class="licence">
        {paragraphs.map((paragraph) => <text class="licence-text">{raw(paragraph)}</text>)}
      </view>
      <text>Choose I accept if you agree with it.</text>
    </Page>
  );
}
