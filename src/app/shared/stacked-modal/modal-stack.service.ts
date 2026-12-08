import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { fromEvent } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export interface ModalLayer {
  id: string;
  close: () => void;
}

@Injectable({
  providedIn: 'root',
})
export class ModalStackService {
  private readonly document = inject(DOCUMENT);
  private readonly layersSignal = signal<ModalLayer[]>([]);

  readonly layers = this.layersSignal.asReadonly();

  readonly topLayerId = computed<string | null>(() => {
    const current = this.layersSignal();
    return current.length > 0 ? current[current.length - 1].id : null;
  });

  constructor() {
    fromEvent<KeyboardEvent>(this.document, 'keydown')
      .pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event.key === 'Escape' && this.layersSignal().length > 0) {
          event.preventDefault();
          this.closeTop();
        }
      });
  }

  register(layer: ModalLayer): void {
    this.layersSignal.update((current) => [...current, layer]);
  }

  unregister(id: string): void {
    this.layersSignal.update((current) => current.filter((l) => l.id !== id));
  }

  getZIndex(id: string): number {
    const index = this.layersSignal().findIndex((l) => l.id === id);
    return index === -1 ? 100 : 100 + index * 10;
  }

  isTopLayer(id: string): boolean {
    return this.topLayerId() === id;
  }

  closeTop(): void {
    const current = this.layersSignal();
    const top = current[current.length - 1];
    top?.close();
  }
}
