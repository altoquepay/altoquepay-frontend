import { Routes } from '@angular/router';

/** Ayuda: sin guard, porque la necesita sobre todo quien no puede iniciar sesión. */
export const supportRoutes: Routes = [
  {
    path: 'help',
    title: 'Ayuda y soporte',
    loadComponent: () => import('./views/help/help.page').then((m) => m.HelpPage),
  },
];
