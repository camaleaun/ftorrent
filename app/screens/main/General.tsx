// M07: what is downloaded, how many copies there are and the Transfer block. It scrolls. A bar shows a fixed value, so
// what is downloaded is a number.
import { __, _x, programText } from 'forge';
import { sampleText } from '../sample.ts';

const time = { time: _x('%dm %ds', 'time left') };
const known = { known: __('%s connected, %s known') };

const done = programText('done', { preview: sampleText('done') });
const availability = programText('availability', { preview: sampleText('availability') });
const timeElapsed = programText('timeElapsed', { texts: time, preview: sampleText('timeElapsed') });
const timeLeft = programText('timeLeft', { texts: time, preview: sampleText('timeLeft') });
const downloaded = programText('downloaded', { preview: sampleText('downloaded') });
const uploaded = programText('uploaded', { preview: sampleText('uploaded') });
const discarded = programText('discarded', { preview: sampleText('discarded') });
const downSpeed = programText('downSpeed', { preview: sampleText('downSpeed') });
const upSpeed = programText('upSpeed', { preview: sampleText('upSpeed') });
const connectedSeeds = programText('connectedSeeds', { texts: known, preview: sampleText('connectedSeeds') });
const connectedPeers = programText('connectedPeers', { texts: known, preview: sampleText('connectedPeers') });
const folder = programText('folder', { preview: sampleText('folder') });
const totalSize = programText('totalSize', { preview: sampleText('totalSize') });
const identifier = programText('identifier', { preview: sampleText('identifier') });
const comment = programText('comment', { preview: sampleText('comment') });

const columns = [
  [[__('Time elapsed:'), timeElapsed], [__('Downloaded:'), downloaded], [__('Download speed:'), downSpeed]],
  [[__('Time remaining:'), timeLeft], [__('Uploaded:'), uploaded], [__('Upload speed:'), upSpeed]],
  [[__('Discarded:'), discarded], [__('Seeds:'), connectedSeeds], [__('Peers:'), connectedPeers]],
];

function Line({ name, value }) {
  return (
    <view class="m07-line">
      <text class="m07-label">{name}</text>
      <text class="m07-bar">{value}</text>
    </view>
  );
}

export default function General() {
  return (
    <view class="m07-general">
      <Line name={__('Downloaded:')} value={done} />
      <Line name={__('Copies available:')} value={availability} />
      <text>{__('Transfer')}</text>
      <view class="m07-columns">
        {columns.map((column, i) => (
          <view class={i < 2 ? 'm07-column' : 'm07-last'}>
            {column.map(([name, value]) => (
              <view class="m07-line">
                <text class={i < 2 ? 'm07-name' : 'm07-short'}>{name}</text>
                <text class="m07-bar">{value}</text>
              </view>
            ))}
          </view>
        ))}
      </view>
      <Line name={__('Folder:')} value={folder} />
      <Line name={__('Total size:')} value={totalSize} />
      <Line name={__('Identifier:')} value={identifier} />
      <Line name={__('Comment:')} value={comment} />
    </view>
  );
}
