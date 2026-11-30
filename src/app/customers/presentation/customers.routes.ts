import { Routes } from '@angular/router';

/** Clientes de la bodega. */
export const customersStoreRoutes: Routes = [
  {
    path: 'customers',
    title: 'Clientes',
    loadComponent: () =>
      import('./views/customer-list/customer-list.page').then((m) => m.CustomerListPage),
  },
  {
    path: 'customers/new',
    title: 'Nuevo cliente',
    data: { parent: { label: 'Clientes', link: '/store/customers' } },
    loadComponent: () =>
      import('./views/customer-new/customer-new.page').then((m) => m.CustomerNewPage),
  },
  {
    path: 'customers/:id',
    title: 'Detalle del cliente',
    data: { parent: { label: 'Clientes', link: '/store/customers' } },
    loadComponent: () =>
      import('./views/customer-detail/customer-detail.page').then((m) => m.CustomerDetailPage),
  },
];

/** Bodega de confianza, dentro de la administración del sistema. */
export const customersAdminRoutes: Routes = [
  {
    path: 'trusted-store',
    title: 'Bodega de confianza',
    loadComponent: () =>
      import('./views/trusted-store/trusted-store.page').then((m) => m.TrustedStorePage),
  },
];
