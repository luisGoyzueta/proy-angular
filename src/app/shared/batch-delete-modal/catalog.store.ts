import { Injectable, computed, signal } from '@angular/core';

export interface CatalogItem {
  id: string;
  name: string;
  category: 'UI' | 'Layout' | 'Tokens';
}

const INITIAL_ITEMS: CatalogItem[] = [
  { id: '1', name: 'Button Primary', category: 'UI' },
  { id: '2', name: 'Modal Shell', category: 'Layout' },
  { id: '3', name: 'Color Palette', category: 'Tokens' },
  { id: '4', name: 'Grid Container', category: 'Layout' },
  { id: '5', name: 'Input Field', category: 'UI' },
];

@Injectable({
  providedIn: 'root',
})
export class CatalogStore {
  private readonly itemsSignal = signal<CatalogItem[]>(INITIAL_ITEMS);
  private readonly querySignal = signal<string>('');
  private readonly selectedIdsSignal = signal<Set<string>>(new Set());

  readonly query = this.querySignal.asReadonly();
  readonly selectedIds = this.selectedIdsSignal.asReadonly();

  readonly filteredItems = computed(() => {
    const term = this.querySignal().trim().toLowerCase();
    const items = this.itemsSignal();
    if (!term) return items;

    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(term) || item.category.toLowerCase().includes(term),
    );
  });

  readonly selectedCount = computed(() => this.selectedIdsSignal().size);

  readonly allVisibleSelected = computed(() => {
    const visible = this.filteredItems();
    const selected = this.selectedIdsSignal();
    return visible.length > 0 && visible.every((item) => selected.has(item.id));
  });

  setQuery(value: string): void {
    this.querySignal.set(value);
  }

  toggleItem(id: string): void {
    this.selectedIdsSignal.update((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  toggleAllVisible(): void {
    const visible = this.filteredItems();
    const selectAll = !this.allVisibleSelected();

    this.selectedIdsSignal.update((current) => {
      const next = new Set(current);
      for (const item of visible) {
        if (selectAll) {
          next.add(item.id);
        } else {
          next.delete(item.id);
        }
      }
      return next;
    });
  }

  deleteSelected(): void {
    const toDelete = this.selectedIdsSignal();
    this.itemsSignal.update((items) => items.filter((item) => !toDelete.has(item.id)));
    this.selectedIdsSignal.set(new Set());
  }
}
