import { Routes } from '@angular/router';

/** Topes del BCRP, dentro de la administración del sistema. */
export const regulationAdminRoutes: Routes = [
  {
    path: 'bcrp-caps',
    title: 'Topes del BCRP',
    loadComponent: () => import('./views/bcrp-caps/bcrp-caps.page').then((m) => m.BcrpCapsPage),
  },
];
