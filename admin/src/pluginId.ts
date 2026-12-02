// Single source of truth: admin and server must share the plugin ID,
// otherwise permission actions (plugin::<id>.read) and routes drift apart.
export { PLUGIN_ID } from '../../server/src/constants';
