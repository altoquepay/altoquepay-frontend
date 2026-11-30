import { Routes } from '@angular/router';

/** Clientes de la bodega. */
export const customersStoreRoutes: Routes = [
  {
    path: 'customers',
    loadComponent: () =>
      import('./views/customer-list/customer-list.page').then((m) => m.CustomerListPage),
  },
  {
    path: 'customers/new',
    loadComponent: () => import('./views/customer-new/customer-new.page').then((m) => m.CustomerNewPage),
  },
  {
    path: 'customers/:id',
    loadComponent: () =>
      import('./views/customer-detail/customer-detail.page').then((m) => m.CustomerDetailPage),
  },
];

/** Bodega de confianza, dentro de la administración del sistema. */
export const customersAdminRoutes: Routes = [
  {
    path: 'trusted-store',
    loadComponent: () =>
      import('./views/trusted-store/trusted-store.page').then((m) => m.TrustedStorePage),
  },
];
