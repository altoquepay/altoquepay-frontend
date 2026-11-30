import { Component, ElementRef, HostListener, inject, input, model, OnDestroy, output } from '@angular/core';
import { Icon } from '../icon/icon';

/**
 * Search field that searches while typing (after a short pause) and can be cleared with ×.
 * Pressing / anywhere else on the page jumps to it, as in most web apps.
 */
@Component({
  selector: 'app-search-box',
  imports: [Icon],
  templateUrl: './search-box.html',
  styleUrl: './search-box.scss',
})
export class SearchBox implements OnDestroy {
  value = model('');
  placeholder = input('Buscar…');
  label = input('Buscar');
  delay = input(350);
  /** The text to search, trimmed: once the user stops typing, presses Enter or clears it. */
  search = output<string>();
  private timer: ReturnType<typeof setTimeout> | undefined;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Shortcut for frequent users: / focuses the search unless they are already typing somewhere. */
  @HostListener('document:keydown', ['$event'])
  focusOnSlash(event: KeyboardEvent): void {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    this.host.nativeElement.querySelector('input')?.focus();
  }

  type(text: string): void {
    this.value.set(text);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.search.emit(text.trim()), this.delay());
  }

  now(): void {
    clearTimeout(this.timer);
    this.search.emit(this.value().trim());
  }

  clear(): void {
    this.value.set('');
    this.now();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
