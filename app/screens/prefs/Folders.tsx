// P03, Folders (docs/rea/preferences.md). Choosing a folder and checking it wait for the system dialogs.
import { __, state } from 'forge';
import Frame from './Frame.tsx';

const saveIn = state(false, { save: 'saveInFolder' });
const moveDone = state(false, { save: 'moveFinished' });
const addLabel = state(false, { save: 'moveAddLabel' });
const onlyDefault = state(true, { save: 'moveOnlyFromDefault' });
const keepTorrents = state(false, { save: 'keepTorrentFiles' });
const moveTorrents = state(false, { save: 'moveTorrentFiles' });
const watch = state(false, { save: 'watchFolder' });
const deleteAdded = state(false, { save: 'watchDelete' });

// Typed text is not stored yet.
const saveFolder = state('');
const doneFolder = state('');
const torrentFolder = state('');
const doneTorrentFolder = state('');
const watchedFolder = state('');

export const title = __('Folders');

export default function Folders() {
  return (
    <Frame title={title}>
      <group class="pf-group" title={__('Downloaded files')}>
        <checkbox checked={saveIn}>Save new downloads in:</checkbox>
        <view class="pf-row">
          <input class="pf-fill" value={saveFolder} enabled={saveIn} />
          <button enabled={saveIn}>Browse...</button>
        </view>
        <checkbox checked={moveDone}>Move finished downloads to:</checkbox>
        <view class="pf-row">
          <input class="pf-fill" value={doneFolder} enabled={moveDone} />
          <button enabled={moveDone}>Browse...</button>
        </view>
        <view class="pf-cols">
          <view class="pf-col">
            <checkbox checked={addLabel} enabled={moveDone}>Add the label to the folder</checkbox>
          </view>
          <view class="pf-col">
            <checkbox checked={onlyDefault} enabled={moveDone}>Only if they are in the default folder</checkbox>
          </view>
        </view>
      </group>
      <group class="pf-group" title={__('Torrent files')}>
        <checkbox checked={keepTorrents}>Keep the torrent files in:</checkbox>
        <view class="pf-row">
          <input class="pf-fill" value={torrentFolder} enabled={keepTorrents} />
          <button enabled={keepTorrents}>Browse...</button>
        </view>
        <checkbox checked={moveTorrents}>Move the torrent files of finished downloads to:</checkbox>
        <view class="pf-row">
          <input class="pf-fill" value={doneTorrentFolder} enabled={moveTorrents} />
          <button enabled={moveTorrents}>Browse...</button>
        </view>
        <checkbox checked={watch}>Add the torrents that appear in:</checkbox>
        <view class="pf-row">
          <input class="pf-fill" value={watchedFolder} enabled={watch} />
          <button enabled={watch}>Browse...</button>
        </view>
        <checkbox checked={deleteAdded} enabled={watch}>Delete them after adding</checkbox>
      </group>
    </Frame>
  );
}
