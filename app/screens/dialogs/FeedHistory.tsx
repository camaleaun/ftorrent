// D06, History tab of the feed rules (D05). No rule downloads yet: the header, the sentence and Delete off.
import { __, _x, state } from 'forge';
import './FeedHistory.css';

const off = state(false);

export default function FeedHistory() {
  return (
    <view class="d06-tab">
      <view class="d06-head gray-band">
        <text class="d06-grow">{_x('Item', 'column')}</text>
        <text class="d06-date">{_x('Downloaded on', 'column')}</text>
      </view>
      <view class="d06-list">
        <text>Nothing was downloaded by the rules yet.</text>
      </view>
      <view class="d06-buttons">
        <button class="d06-button" enabled={off}>Delete</button>
      </view>
    </view>
  );
}
