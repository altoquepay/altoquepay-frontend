import { Routes } from '@angular/router';

/** Ayuda: sin guard, porque la necesita sobre todo quien no puede iniciar sesión. */
export const supportRoutes: Routes = [
  {
    path: 'help',
    loadComponent: () => import('./views/help/help.page').then((m) => m.HelpPage),
  },
];
