import { Routes } from '@angular/router';

/** Ciclos, estados de cuenta y pagos de la bodega. */
export const billingStoreRoutes: Routes = [
  {
    path: 'customers/:id/cycles/:year/:month',
    title: 'Estado de cuenta',
    data: { parent: { label: 'Ciclos', link: '/store/cycles' } },
    loadComponent: () => import('./views/statement/statement.page').then((m) => m.StatementPage),
  },
  {
    path: 'cycles',
    title: 'Ciclos y estados de cuenta',
    loadComponent: () => import('./views/cycle-list/cycle-list.page').then((m) => m.CycleListPage),
  },
  {
    path: 'payments',
    title: 'Pagos y mora',
    loadComponent: () =>
      import('./views/payments-hub/payments-hub.page').then((m) => m.PaymentsHubPage),
  },
  {
    path: 'payments/history',
    title: 'Historial de pagos',
    data: { parent: { label: 'Pagos', link: '/store/payments' } },
    loadComponent: () =>
      import('./views/payment-list/payment-list.page').then((m) => m.PaymentListPage),
  },
  {
    path: 'payments/new',
    title: 'Registrar cobro',
    data: { parent: { label: 'Pagos', link: '/store/payments' } },
    loadComponent: () =>
      import('./views/payment-new/payment-new.page').then((m) => m.PaymentNewPage),
  },
];
