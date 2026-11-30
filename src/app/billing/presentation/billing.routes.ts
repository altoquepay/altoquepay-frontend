import { Routes } from '@angular/router';

/** Ciclos, estados de cuenta y pagos de la bodega. */
export const billingStoreRoutes: Routes = [
  {
    path: 'customers/:id/cycles/:year/:month',
    loadComponent: () => import('./views/statement/statement.page').then((m) => m.StatementPage),
  },
  {
    path: 'cycles',
    loadComponent: () => import('./views/cycle-list/cycle-list.page').then((m) => m.CycleListPage),
  },
  {
    path: 'payments',
    loadComponent: () => import('./views/payments-hub/payments-hub.page').then((m) => m.PaymentsHubPage),
  },
  {
    path: 'payments/history',
    loadComponent: () => import('./views/payment-list/payment-list.page').then((m) => m.PaymentListPage),
  },
  {
    path: 'payments/new',
    loadComponent: () => import('./views/payment-new/payment-new.page').then((m) => m.PaymentNewPage),
  },
];
