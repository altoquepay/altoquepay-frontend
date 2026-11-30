import { Routes } from '@angular/router';

const productForm = () =>
  import('./views/product-form/product-form.page').then((m) => m.ProductFormPage);

/** Productos de la bodega: la misma vista crea y edita. */
export const catalogStoreRoutes: Routes = [
  {
    path: 'products',
    title: 'Productos',
    loadComponent: () =>
      import('./views/product-list/product-list.page').then((m) => m.ProductListPage),
  },
  {
    path: 'products/new',
    title: 'Nuevo producto',
    data: { parent: { label: 'Productos', link: '/store/products' } },
    loadComponent: productForm,
  },
  {
    path: 'products/:id',
    title: 'Detalle del producto',
    data: { parent: { label: 'Productos', link: '/store/products' } },
    loadComponent: productForm,
  },
];
