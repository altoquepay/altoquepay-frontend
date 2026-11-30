import { Routes } from '@angular/router';

/** Compras al crédito y sus cuotas. */
export const creditStoreRoutes: Routes = [
  {
    path: 'purchases',
    loadComponent: () =>
      import('./views/purchase-list/purchase-list.page').then((m) => m.PurchaseListPage),
  },
  {
    path: 'purchases/new',
    loadComponent: () => import('./views/purchase-new/purchase-new.page').then((m) => m.PurchaseNewPage),
  },
  {
    path: 'purchases/:id',
    loadComponent: () =>
      import('./views/purchase-detail/purchase-detail.page').then((m) => m.PurchaseDetailPage),
  },
  {
    path: 'installments',
    loadComponent: () =>
      import('./views/installment-list/installment-list.page').then((m) => m.InstallmentListPage),
  },
];
