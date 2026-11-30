import { Route } from '@angular/router';
import { routes } from './app.routes';

/** Todas las URLs que se pueden abrir, con el prefijo de su panel. */
function urls(list: Route[], prefix = ''): string[] {
  return list.flatMap((route) => {
    const url = [prefix, route.path].filter(Boolean).join('/');
    return route.children ? urls(route.children, url) : route.redirectTo ? [] : [url];
  });
}


describe('routes', () => {
  it('lets anyone open the help page', () => {
    const help = routes.find((route) => route.path === 'help');
    expect(help?.loadComponent).toBeDefined();
    expect(help?.canActivate).toBeUndefined();
  });

  it('declares the help page before the catch-all redirect', () => {
    const helpIndex = routes.findIndex((route) => route.path === 'help');
    expect(helpIndex).toBeGreaterThan(-1);
    expect(helpIndex).toBeLessThan(routes.findIndex((route) => route.path === '**'));
  });

  it('keeps every page of the three panels, each context declaring its own routes', () => {
    expect(urls(routes).sort()).toEqual(
      [
        'activate',
        'admin/bcrp-caps',
        'admin/stores',
        'admin/trusted-store',
        'change-password',
        'forgot-password',
        'help',
        'login',
        'portal',
        'portal/stores/:storeId',
        'register',
        'reset-password',
        'store/customers',
        'store/customers/:id',
        'store/customers/:id/cycles/:year/:month',
        'store/customers/new',
        'store/cycles',
        'store/dashboard',
        'store/installments',
        'store/payments',
        'store/payments/history',
        'store/payments/new',
        'store/products',
        'store/products/:id',
        'store/products/new',
        'store/profile',
        'store/purchases',
        'store/purchases/:id',
        'store/purchases/new',
        'store/reports',
      ].sort(),
    );
  });

  it('guards each panel by its role', () => {
    for (const panel of ['store', 'portal', 'admin']) {
      expect(routes.find((route) => route.path === panel)?.canActivate).toHaveLength(2);
    }
  });
});
