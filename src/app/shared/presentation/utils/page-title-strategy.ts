import { Injectable, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** La pantalla de la que depende otra, para volver a ella desde las migas de pan. */
export interface ParentPage {
  label: string;
  link: string;
}

/** Dónde está el usuario: el nombre de la pantalla y, si es un detalle o un formulario, su pantalla padre. */
export interface PageLocation {
  title: string;
  parent: ParentPage | null;
}

export const APP_NAME = 'AlToquePay';

/**
 * Nombra la pestaña del navegador con el título de la ruta ("Nueva venta · AlToquePay") y guarda
 * dónde está el usuario para que el shell muestre las migas de pan.
 */
@Injectable({ providedIn: 'root' })
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  readonly location = signal<PageLocation | null>(null);

  override updateTitle(state: RouterStateSnapshot): void {
    const title = this.buildTitle(state);
    this.title.setTitle(title ? `${title} · ${APP_NAME}` : APP_NAME);
    this.location.set(title ? { title, parent: deepestParent(state.root) } : null);
  }
}

function deepestParent(route: ActivatedRouteSnapshot): ParentPage | null {
  let parent: ParentPage | null = null;
  for (let r: ActivatedRouteSnapshot | null = route; r; r = r.firstChild) {
    parent = (r.data['parent'] as ParentPage | undefined) ?? parent;
  }
  return parent;
}
