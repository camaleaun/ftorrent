// D12, Advanced tab of the properties (D11): only its title for now.
import { _x } from 'forge';

export default function PropertiesAdvanced() {
  return (
    <view class="d12-tab">
      <text>{_x('Advanced', 'tab')}</text>
    </view>
  );
}
