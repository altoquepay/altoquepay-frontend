import { Routes } from '@angular/router';
import { guestGuard } from '../../iam/infrastructure/auth.guard';

/** Registro público de una bodega. */
export const storesPublicRoutes: Routes = [
  {
    path: 'register',
    title: 'Registrar bodega',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./views/register-store/register-store.page').then((m) => m.RegisterStorePage),
  },
];

/** Perfil de la bodega, dentro del panel del administrador de la bodega. */
export const storesStoreRoutes: Routes = [
  {
    path: 'profile',
    title: 'Perfil del negocio',
    loadComponent: () =>
      import('./views/store-profile/store-profile.page').then((m) => m.StoreProfilePage),
  },
];

/** Bodegas registradas, dentro de la administración del sistema. */
export const storesAdminRoutes: Routes = [
  {
    path: 'stores',
    title: 'Bodegas',
    loadComponent: () =>
      import('./views/admin-stores/admin-stores.page').then((m) => m.AdminStoresPage),
  },
];
