// P13, Interface extras (docs/rea/preferences.md). The search engines are single lines until a field takes several.
import { __, _x, state } from 'forge';
import Frame from './Frame.tsx';
import './InterfaceExtras.css';

const ownSpeeds = state(false, { save: 'ownSpeeds' });
const speeds = '0,5,10,15,20,30,40,50,100,150,200,300,400,500';
const uploads = state(speeds);
const downloads = state(speeds);
const labels = state('');
const engine1 = state('');
const engine2 = state('');
const engine3 = state('');
const engine4 = state('');

export const title = _x('Interface extras', 'page');

export default function InterfaceExtras() {
  return (
    <Frame title={title}>
      <group class="box" title={__('Speeds in the menus')}>
        <checkbox checked={ownSpeeds}>Choose the values (separated by commas)</checkbox>
        <view class="p13-row">
          <text class="p13-label">Upload:</text>
          <input class="p13-input" value={uploads} enabled={ownSpeeds} />
        </view>
        <view class="p13-row">
          <text class="p13-label">Download:</text>
          <input class="p13-input" value={downloads} enabled={ownSpeeds} />
        </view>
      </group>
      <group class="box" title={__('Labels that are always there')}>
        <text>Separated by |</text>
        <input value={labels} />
      </group>
      <group class="box" title={__('Search engines (one per line: name|address)')}>
        <input value={engine1} />
        <input value={engine2} />
        <input value={engine3} />
        <input value={engine4} />
      </group>
    </Frame>
  );
}
