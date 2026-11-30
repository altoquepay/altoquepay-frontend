import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, TitleStrategy } from '@angular/router';
import { PageTitleStrategy } from './page-title-strategy';

@Component({ template: '' })
class Blank {}

describe('PageTitleStrategy', () => {
  async function open(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'store/purchases', title: 'Compras al crédito', component: Blank },
          {
            path: 'store/purchases/:id',
            title: 'Detalle de la compra',
            data: { parent: { label: 'Créditos', link: '/store/purchases' } },
            component: Blank,
          },
        ]),
        { provide: TitleStrategy, useExisting: PageTitleStrategy },
      ],
    });
    await TestBed.inject(Router).navigateByUrl(url);
    return { tab: TestBed.inject(Title).getTitle(), where: TestBed.inject(PageTitleStrategy).location() };
  }

  it('names the browser tab after the page', async () => {
    const { tab, where } = await open('/store/purchases');
    expect(tab).toBe('Compras al crédito · AlToquePay');
    expect(where).toEqual({ title: 'Compras al crédito', parent: null });
  });

  it('remembers the page a detail belongs to, for the breadcrumbs', async () => {
    const { tab, where } = await open('/store/purchases/10');
    expect(tab).toBe('Detalle de la compra · AlToquePay');
    expect(where?.parent).toEqual({ label: 'Créditos', link: '/store/purchases' });
  });
});
