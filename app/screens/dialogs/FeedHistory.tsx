// D06, History tab of the feed rules (D05). No rule downloads yet: an empty table, the sentence and Delete off.
import { __, _x, state } from 'forge';
import './FeedHistory.css';

const off = state(false);

export default function FeedHistory() {
  return (
    <view class="d06-tab">
      <table class="d06-list">
        <column width={480}>{_x('Item', 'column')}</column>
        <column width={160}>{_x('Downloaded on', 'column')}</column>
      </table>
      <text class="d06-empty">Nothing was downloaded by the rules yet.</text>
      <view class="d06-buttons">
        <button class="d06-button" enabled={off}>Delete</button>
      </view>
    </view>
  );
}
