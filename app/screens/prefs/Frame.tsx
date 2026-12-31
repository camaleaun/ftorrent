// The frame of a page of the preferences: the band with its title, then its groups.
import './Frame.css';

export default function Frame({ title, children }) {
  return (
    <view class="sheet white-pane">
      <view class="band gray-band">
        <text class="band-title">{title}</text>
      </view>
      <view class="prefs-rule" />
      <view class="groups">
        {children}
        <view class="stretch" />
      </view>
    </view>
  );
}
