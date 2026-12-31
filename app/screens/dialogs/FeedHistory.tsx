// D06, History tab of the feed rules (D05): only its title for now.
import { _x } from 'forge';

export default function FeedHistory() {
  return (
    <view class="d06-tab">
      <text>{_x('History', 'tab')}</text>
    </view>
  );
}
