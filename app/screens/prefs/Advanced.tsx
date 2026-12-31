// P12, Advanced (docs/rea/preferences.md). A table has fixed cells, so no value can be changed yet: the editor under the
// list only takes text, and Set and the way back to the default wait. None of these options does anything yet.
import { __, _x, choice, is, not, state } from 'forge';
import Frame from './Frame.tsx';
import './Advanced.css';

const options = [
  ['allow_pairing', 'true'],
  ['bt.allow_same_ip', 'false'],
  ['bt.ban_ratio', '128'],
  ['bt.ban_threshold', '3'],
  ['bt.compact_allocation', 'false'],
  ['bt.connect_speed', '7'],
  ['bt.enable_tracker', 'false'],
  ['bt.graceful_shutdown', 'true'],
  ['bt.multiscrape', 'true'],
  ['bt.no_connect_to_services', 'true'],
  ['bt.no_connect_to_services_list', '25,80,110,443,6666,6667'],
  ['bt.prio_first_last_piece', 'false'],
  ['bt.ratelimit_tcp_only', 'false'],
  ['bt.scrape_stopped', 'false'],
  ['bt.send_have_to_seed', 'true'],
  ['bt.set_sockbuf', 'false'],
  ['bt.shutdown_tracker_timeout', '15'],
  ['bt.shutdown_upnp_timeout', '5'],
  ['bt.tcp_rate_control', 'true'],
  ['bt.transp_disposition', '31'],
  ['bt.use_ban_ratio', 'true'],
  ['bt.use_rangeblock', 'true'],
  ['btapps.auto_update_btapps', 'true'],
  ['btapps.auto_update_btinstalls', 'false'],
  ['btapps.install_unsigned_apps', 'false'],
  ['dht.rate', '-1'],
  ['diskio.coalesce_write_size', '2097152'],
  ['diskio.coalesce_writes', 'true'],
  ['diskio.flush_files', 'true'],
  ['diskio.max_write_queue', '32'],
  ['diskio.no_zero', 'true'],
  ['diskio.smart_hash', 'true'],
  ['diskio.smart_sparse_hash', 'true'],
  ['diskio.sparse_files', 'false'],
  ['diskio.use_partfile', 'true'],
  ['gui.auto_restart', 'true'],
  ['gui.bypass_search_redirect', 'false'],
  ['gui.color_progress_bars', 'true'],
  ['gui.compat_diropen', 'false'],
  ['gui.default_del_action', '0'],
  ['gui.delete_to_trash', 'true'],
  ['gui.graph_legend', 'true'],
  ['gui.graph_overhead', 'true'],
  ['gui.graph_tcp_rate_control', 'false'],
  ['gui.graphic_progress', 'true'],
  ['gui.log_date', 'true'],
  ['gui.overhead_in_statusbar', 'false'],
  ['gui.piecebar_progress', 'false'],
  ['gui.report_problems', 'true'],
  ['gui.show_av_icon', 'false'],
  ['gui.show_rss_favicons', 'true'],
  ['gui.tall_category_list', 'true'],
  ['gui.toolbar_labels', 'false'],
  ['gui.transparent_graph_legend', 'false'],
  ['gui.update_rate', '1000'],
  ['ipfilter.enable', 'true'],
  ['isp.bep22', 'false'],
  ['net.bind_ip', ''],
  ['net.calc_overhead', 'false'],
  ['net.calc_rss_overhead', 'true'],
  ['net.calc_tracker_overhead', 'true'],
  ['net.disable_incoming_ipv6', 'false'],
  ['net.discoverable', 'true'],
  ['net.limit_excludeslocal', 'false'],
  ['net.low_cpu', 'false'],
  ['net.max_halfopen', '100'],
  ['net.outgoing_ip', ''],
  ['net.outgoing_max_port', '0'],
  ['net.outgoing_port', '0'],
  ['net.upnp_tcp_only', 'false'],
  ['net.utp_dynamic_packet_size', 'true'],
  ['net.utp_initial_packet_size', '4'],
  ['net.utp_packet_size_interval', '10'],
  ['net.utp_receive_target_delay', '100'],
  ['net.utp_target_delay', '100'],
  ['net.wsaevents', '6'],
  ['peer.disconnect_inactive', 'true'],
  ['peer.disconnect_inactive_interval', '300'],
  ['peer.lazy_bitfield', 'true'],
  ['peer.resolve_country', 'false'],
  ['queue.dont_count_slow_dl', 'true'],
  ['queue.dont_count_slow_ul', 'true'],
  ['queue.prio_no_seeds', 'true'],
  ['queue.slow_dl_threshold', '1000'],
  ['queue.slow_ul_threshold', '1000'],
  ['queue.use_seed_peer_ratio', 'true'],
  ['rss.feed_as_default_label', 'true'],
  ['rss.smart_repack_filter', 'true'],
  ['rss.update_interval', '15'],
  ['sys.enable_wine_hacks', 'true'],
  ['webui.token_auth', 'true'],
];

const option = choice('none');
const value = state('');
const off = state(false);

export const title = __('Advanced');

export default function Advanced() {
  return (
    <Frame title={title}>
      <text>These options can break fTorrent. Change them only if you know what they do.</text>
      <table class="p12-list" group={option}>
        <column width={360}>{__('Name')}</column>
        <column width={170}>{_x('Value', 'column')}</column>
        {options.map(([name, initial]) => <row value={name} cells={[name, initial]} />)}
      </table>
      <view class="pf-row">
        <text>Value:</text>
        <input class="pf-fill" value={value} enabled={not(is(option, 'none'))} />
        <button enabled={off}>Set</button>
        <button enabled={off}>Back to the default</button>
      </view>
      <text visible={not(is(option, 'none'))}>This option has no effect in this version.</text>
    </Frame>
  );
}
