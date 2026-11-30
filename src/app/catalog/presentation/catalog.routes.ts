import { Routes } from '@angular/router';

const productForm = () =>
  import('./views/product-form/product-form.page').then((m) => m.ProductFormPage);

/** Productos de la bodega: la misma vista crea y edita. */
export const catalogStoreRoutes: Routes = [
  {
    path: 'products',
    loadComponent: () => import('./views/product-list/product-list.page').then((m) => m.ProductListPage),
  },
  { path: 'products/new', loadComponent: productForm },
  { path: 'products/:id', loadComponent: productForm },
];
