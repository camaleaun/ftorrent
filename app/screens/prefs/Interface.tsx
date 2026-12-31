// P02, Interface (docs/rea/preferences.md).
import { __, _x, choice, state } from 'forge';
import Frame from './Frame.tsx';
import './Interface.css';

// Exported for the question about removing, which has the same option as its "Always ask" box.
export const askRemoveTorrents = state(true, { save: 'askRemoveTorrents' });
const askRemoveTrackers = state(true, { save: 'askRemoveTrackers' });
const askClose = state(true, { save: 'askClose' });
const shadeRows = state(false, { save: 'shadeRows' });
const speedInTitle = state(false, { save: 'speedInTitle' });
const limitsInStatus = state(false, { save: 'limitsInStatus' });
const finePriority = state(false, { save: 'finePriority' });

export const closeToTray = state(true, { save: 'closeToTray' });
const minimizeToTray = state(false, { save: 'minimizeToTray' });
const alwaysIcon = state(true, { save: 'alwaysTrayIcon' });
const singleClick = state(false, { save: 'traySingleClick' });
const notifications = state(true, { save: 'notifications' });
const activateOnClick = state(true, { save: 'activateOnClick' });

const addStopped = state(false, { save: 'addStopped' });
const addToFront = state(true, { save: 'addToFront' });
const addShowFiles = state(true, { save: 'addShowFiles' });

const whenSharing = choice('folder', { save: 'doubleClickSharing' });
const whenDownloading = choice('properties', { save: 'doubleClickDownloading' });

export const title = __('Interface');

export default function Interface() {
  return (
    <Frame title={title}>
      <group class="pf-group" title={__('Lists and questions')}>
        <view class="pf-cols p02-cols">
          <view class="p02-first">
            <checkbox checked={askRemoveTorrents}>Ask before removing torrents</checkbox>
            <checkbox checked={askRemoveTrackers}>Ask before removing trackers</checkbox>
            <checkbox checked={askClose}>Ask before closing fTorrent</checkbox>
          </view>
          <view class="pf-col">
            <checkbox checked={speedInTitle}>Speed in the window title</checkbox>
            <checkbox checked={shadeRows}>Shade every other row</checkbox>
            <checkbox checked={finePriority}>More levels of file priority</checkbox>
          </view>
        </view>
        <checkbox checked={limitsInStatus}>Speed limits in the status bar</checkbox>
      </group>
      <group class="pf-group" title={__('Tray icon')}>
        <view class="pf-cols p02-cols">
          <view class="p02-first">
            <checkbox checked={closeToTray}>Closing keeps fTorrent in the tray</checkbox>
            <checkbox checked={minimizeToTray}>Minimizing sends it to the tray</checkbox>
            <checkbox checked={alwaysIcon}>Always show the icon</checkbox>
          </view>
          <view class="pf-col">
            <checkbox checked={singleClick}>Open with a single click</checkbox>
            <checkbox checked={notifications}>Show notifications</checkbox>
          </view>
        </view>
        <checkbox checked={activateOnClick}>A click always brings the window to the front</checkbox>
      </group>
      <group class="pf-group" title={__('When a torrent is added')}>
        <view class="pf-cols p02-cols">
          <view class="p02-first">
            <checkbox checked={addStopped}>Add without starting</checkbox>
          </view>
          <view class="pf-col">
            <checkbox checked={addToFront}>Bring the window to the front</checkbox>
          </view>
        </view>
        <checkbox checked={addShowFiles}>Show the files before adding</checkbox>
      </group>
      <group class="pf-group" title={__('Double click')}>
        <view class="pf-row">
          <text class="p02-label">While sharing:</text>
          <select group={whenSharing} class="p02-list">
            <option value="properties">{_x('Show the properties', 'double click')}</option>
            <option value="startStop">{_x('Start or stop', 'double click')}</option>
            <option value="folder">{_x('Open the folder', 'double click')}</option>
          </select>
        </view>
        <view class="pf-row">
          <text class="p02-label">While downloading:</text>
          <select group={whenDownloading} class="p02-list">
            <option value="properties">{_x('Show the properties', 'double click')}</option>
            <option value="startStop">{_x('Start or stop', 'double click')}</option>
            <option value="folder">{_x('Open the folder', 'double click')}</option>
          </select>
        </view>
      </group>
    </Frame>
  );
}
