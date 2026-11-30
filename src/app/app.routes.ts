import { Routes } from '@angular/router';
import { billingStoreRoutes } from './billing/presentation/billing.routes';
import { catalogStoreRoutes } from './catalog/presentation/catalog.routes';
import { creditStoreRoutes } from './credit/presentation/credit.routes';
import { customersAdminRoutes, customersStoreRoutes } from './customers/presentation/customers.routes';
import { authGuard, roleGuard } from './iam/infrastructure/auth.guard';
import { iamRoutes } from './iam/presentation/iam.routes';
import { regulationAdminRoutes } from './regulation/presentation/regulation.routes';
import { reportingPortalRoutes, reportingStoreRoutes } from './reporting/presentation/reporting.routes';
import { storesAdminRoutes, storesPublicRoutes, storesStoreRoutes } from './stores/presentation/stores.routes';
import { supportRoutes } from './support/presentation/support.routes';

/** El mismo shell (menú lateral y barra superior) para los tres paneles. */
const shell = () => import('./shared/presentation/components/shell/shell').then((m) => m.Shell);

/**
 * Cada contexto declara sus rutas en su presentation/*.routes.ts; aquí solo se reparten por panel
 * y se protegen por rol.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  // ---------- Públicas ----------
  ...iamRoutes,
  ...storesPublicRoutes,
  ...supportRoutes,

  // ---------- Bodega (STORE_ADMIN) ----------
  {
    path: 'store',
    canActivate: [authGuard, roleGuard('STORE_ADMIN')],
    loadComponent: shell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      ...reportingStoreRoutes,
      ...storesStoreRoutes,
      ...customersStoreRoutes,
      ...billingStoreRoutes,
      ...catalogStoreRoutes,
      ...creditStoreRoutes,
    ],
  },

  // ---------- Portal del cliente (CUSTOMER) ----------
  {
    path: 'portal',
    canActivate: [authGuard, roleGuard('CUSTOMER')],
    loadComponent: shell,
    children: reportingPortalRoutes,
  },

  // ---------- Administración del sistema (SYSTEM_ADMIN) ----------
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard('SYSTEM_ADMIN')],
    loadComponent: shell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'stores' },
      ...storesAdminRoutes,
      ...regulationAdminRoutes,
      ...customersAdminRoutes,
    ],
  },

  { path: '**', redirectTo: 'login' },
];
