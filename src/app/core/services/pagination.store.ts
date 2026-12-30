import { Injectable, computed, linkedSignal, signal } from '@angular/core';

export interface ComponentRow {
  id: string;
  name: string;
  status: 'Estable' | 'Beta';
  owner: string;
}

const SAMPLE_ROWS: ComponentRow[] = [
  { id: '1', name: 'Button Primary', status: 'Estable', owner: 'Equipo Core' },
  { id: '2', name: 'Modal Dialog', status: 'Estable', owner: 'Equipo Core' },
  { id: '3', name: 'Drawer Sheet', status: 'Estable', owner: 'Sistema UI' },
  { id: '4', name: 'Data Grid', status: 'Beta', owner: 'Producto' },
  { id: '5', name: 'Command Palette', status: 'Beta', owner: 'Sistema UI' },
  { id: '6', name: 'Toast Queue', status: 'Estable', owner: 'Equipo Core' },
  { id: '7', name: 'Color Picker', status: 'Beta', owner: 'Diseño' },
  { id: '8', name: 'Tabs Container', status: 'Estable', owner: 'Sistema UI' },
  { id: '9', name: 'Accordion Group', status: 'Estable', owner: 'Sistema UI' },
  { id: '10', name: 'Date Range', status: 'Beta', owner: 'Producto' },
];

@Injectable({
  providedIn: 'root',
})
export class PaginationStore {
  private readonly itemsSignal = signal<ComponentRow[]>(SAMPLE_ROWS);
  readonly pageSize = signal<number>(3);

  readonly currentPage = linkedSignal({
    source: this.pageSize,
    computation: () => 1,
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.itemsSignal().length / this.pageSize())),
  );

  readonly paginatedItems = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.itemsSignal().slice(start, start + this.pageSize());
  });

  readonly hasPrev = computed(() => this.currentPage() > 1);
  readonly hasNext = computed(() => this.currentPage() < this.totalPages());

  setPageSize(size: number): void {
    this.pageSize.set(Number(size));
  }

  nextPage(): void {
    if (this.hasNext()) {
      this.currentPage.update((p) => p + 1);
    }
  }

  prevPage(): void {
    if (this.hasPrev()) {
      this.currentPage.update((p) => p - 1);
    }
  }
}
