// M07: what is downloaded, how many copies there are and the Transfer block. It scrolls.
import { __, _x, raw, sprintf } from 'forge';

export default function General({ sample }) {
  const known = (pair: string[]) => sprintf(__('%s connected, %s known'), pair[0], pair[1]);
  const elapsed = sprintf(_x('%dm %ds', 'time left'), sample.elapsed[0], sample.elapsed[1]);
  const left = sample.left ? sprintf(_x('%dm %ds', 'time left'), sample.left[0], sample.left[1]) : raw('');
  const columns = [
    [[__('Time elapsed:'), elapsed], [__('Downloaded:'), raw(sample.downloaded)], [__('Download speed:'), raw(sample.down)]],
    [[__('Time remaining:'), left], [__('Uploaded:'), raw(sample.uploaded)], [__('Upload speed:'), raw(sample.up)]],
    [[__('Discarded:'), raw(sample.discarded)], [__('Seeds:'), known(sample.connected)], [__('Peers:'), known(sample.connectedPeers)]],
  ];
  return (
    <view class="m07-general">
      <view class="m07-line">
        <text class="m07-label">{__('Downloaded:')}</text>
        <progress class="m07-bar" value={sample.progress} />
        <text class="m07-value">{raw(sample.done)}</text>
      </view>
      <view class="m07-line">
        <text class="m07-label">{__('Copies available:')}</text>
        <text class="m07-bar">{raw(sample.availability)}</text>
      </view>
      <text>{__('Transfer')}</text>
      <view class="m07-columns">
        {columns.map((column, i) => (
          <view class={i < 2 ? 'm07-column' : 'm07-last'}>
            {column.map(([name, value]) => (
              <view class="m07-line">
                <text class={i < 2 ? 'm07-name' : 'm07-short'}>{name}</text>
                <text>{value}</text>
              </view>
            ))}
          </view>
        ))}
      </view>
      {[
        [__('Folder:'), sample.folder],
        [__('Total size:'), sample.size],
        [__('Identifier:'), sample.identifier],
        [__('Comment:'), sample.comment],
      ].map(([name, value]) => (
        <view class="m07-line">
          <text class="m07-label">{name}</text>
          <text>{raw(value)}</text>
        </view>
      ))}
    </view>
  );
}
