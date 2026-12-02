import { PLUGIN_ID } from '../constants';

const adminApiRoutes = {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/config',
      handler: 'matomo.config',
      config: {
        policies: [
          'admin::isAuthenticatedAdmin',
          {
            name: 'admin::hasPermissions',
            config: { actions: [`plugin::${PLUGIN_ID}.read`] },
          },
        ],
      },
    },
  ],
};

export default adminApiRoutes;
