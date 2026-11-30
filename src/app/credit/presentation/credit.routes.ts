import { Routes } from '@angular/router';

/** Compras al crédito y sus cuotas. */
export const creditStoreRoutes: Routes = [
  {
    path: 'purchases',
    title: 'Compras al crédito',
    loadComponent: () =>
      import('./views/purchase-list/purchase-list.page').then((m) => m.PurchaseListPage),
  },
  {
    path: 'purchases/new',
    title: 'Nueva venta',
    data: { parent: { label: 'Créditos', link: '/store/purchases' } },
    loadComponent: () =>
      import('./views/purchase-new/purchase-new.page').then((m) => m.PurchaseNewPage),
  },
  {
    path: 'purchases/:id',
    title: 'Detalle de la compra',
    data: { parent: { label: 'Créditos', link: '/store/purchases' } },
    loadComponent: () =>
      import('./views/purchase-detail/purchase-detail.page').then((m) => m.PurchaseDetailPage),
  },
  {
    path: 'installments',
    title: 'Cuotas semanales',
    loadComponent: () =>
      import('./views/installment-list/installment-list.page').then((m) => m.InstallmentListPage),
  },
];
