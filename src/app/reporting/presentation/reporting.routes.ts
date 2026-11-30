import { Routes } from '@angular/router';

/** Panel principal y reportes de la bodega. */
export const reportingStoreRoutes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./views/dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./views/report-summary/report-summary.page').then((m) => m.ReportSummaryPage),
  },
];

/** Portal del cliente: sus bodegas y su deuda en cada una. */
export const reportingPortalRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./views/portal-home/portal-home.page').then((m) => m.PortalHomePage),
  },
  {
    path: 'stores/:storeId',
    loadComponent: () => import('./views/portal-store/portal-store.page').then((m) => m.PortalStorePage),
  },
];
