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
            config: { actions: ['plugin::matomo.read'] },
          },
        ],
      },
    },
  ],
};

export default adminApiRoutes;
