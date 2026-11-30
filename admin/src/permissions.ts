// Must match the action registered on the server (server PLUGIN_ID is 'matomo').
// The admin PLUGIN_ID ('matomo-strapi') is different, so it can't be used here.
export const PERMISSIONS = {
  read: [{ action: 'plugin::matomo.read', subject: null }],
};
