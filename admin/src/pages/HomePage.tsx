import { lazy, Suspense } from 'react';
import { Page } from '@strapi/strapi/admin';
import { PERMISSIONS } from '../permissions';

const Dashboard = lazy(() => import('../components/Dashboard'));

const HomePage = () => {
  return (
    <Page.Protect permissions={PERMISSIONS.read}>
      <Suspense fallback={<Page.Loading />}>
        <Dashboard />
      </Suspense>
    </Page.Protect>
  );
};

export { HomePage };
