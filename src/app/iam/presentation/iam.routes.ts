import { Routes } from '@angular/router';
import { guestGuard, sessionGuard } from '../infrastructure/auth.guard';

/** Inicio de sesión y recuperación de acceso: públicas, salvo el cambio de contraseña. */
export const iamRoutes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./views/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'forgot-password',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./views/forgot-password/forgot-password.page').then((m) => m.ForgotPasswordPage),
  },
  {
    // El link del correo apunta a {FRONTEND_URL}/reset-password?token=…
    path: 'reset-password',
    loadComponent: () =>
      import('./views/reset-password/reset-password.page').then((m) => m.ResetPasswordPage),
  },
  {
    path: 'activate',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./views/redeem-access-code/redeem-access-code.page').then((m) => m.RedeemAccessCodePage),
  },
  {
    path: 'change-password',
    canActivate: [sessionGuard],
    loadComponent: () =>
      import('./views/change-password/change-password.page').then((m) => m.ChangePasswordPage),
  },
];
