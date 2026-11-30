import { Routes } from '@angular/router';

/** Panel principal y reportes de la bodega. */
export const reportingStoreRoutes: Routes = [
  {
    path: 'dashboard',
    title: 'Panel principal',
    loadComponent: () => import('./views/dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: 'reports',
    title: 'Reporte del período',
    loadComponent: () =>
      import('./views/report-summary/report-summary.page').then((m) => m.ReportSummaryPage),
  },
];

/** Portal del cliente: sus bodegas y su deuda en cada una. */
export const reportingPortalRoutes: Routes = [
  {
    path: '',
    title: 'Mis bodegas',
    loadComponent: () =>
      import('./views/portal-home/portal-home.page').then((m) => m.PortalHomePage),
  },
  {
    path: 'stores/:storeId',
    title: 'Mi cuenta en la bodega',
    data: { parent: { label: 'Mis bodegas', link: '/portal' } },
    loadComponent: () =>
      import('./views/portal-store/portal-store.page').then((m) => m.PortalStorePage),
  },
];
