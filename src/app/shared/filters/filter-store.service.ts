// filter-store.service.ts
import { Injectable, signal, computed } from '@angular/core';

export interface ProductItem {
  id: string;
  name: string;
  category: 'UI' | 'Frontend' | 'Accesibilidad';
  inStock: boolean;
}

@Injectable({ providedIn: 'root' })
export class FilterStoreService {
  private readonly _products = signal<ProductItem[]>([
    { id: '1', name: 'Sistema de Diseño', category: 'UI', inStock: true },
    { id: '2', name: 'Guía ARIA', category: 'Accesibilidad', inStock: true },
    { id: '3', name: 'Componentes PrimeNG', category: 'Frontend', inStock: false },
    { id: '4', name: 'Auditoría WCAG', category: 'Accesibilidad', inStock: true },
  ]);

  readonly categories = ['UI', 'Frontend', 'Accesibilidad'] as const;
  readonly selectedCategories = signal<string[]>([]);
  readonly onlyInStock = signal(false);

  // TODO: Exponer filteredProducts con computed() aplicando selectedCategories y onlyInStock
  readonly filteredProducts = computed(() => {
    const cats = this.selectedCategories();
    const stockOnly = this.onlyInStock();

    return this._products().filter((item) => {
      const matchesCat = cats.length === 0 || cats.includes(item.category);
      const matchesStock = !stockOnly || item.inStock;
      return matchesCat && matchesStock;
    });
  });

  // TODO: Exponer activeFilterCount con computed() para mostrar un badge en el botón
  readonly activeFilterCount = computed(
    () => this.selectedCategories().length + (this.onlyInStock() ? 1 : 0),
  );

  toggleCategory(category: string): void {
    // TODO: Agregar o quitar la categoría de selectedCategories
    this.selectedCategories.update((current) =>
      current.includes(category) ? current.filter((c) => c !== category) : [...current, category],
    );
  }

  toggleInStock(checked: boolean): void {
    this.onlyInStock.set(checked);
  }

  resetFilters(): void {
    // TODO: Restablecer selectedCategories a [] y onlyInStock a false
    this.selectedCategories.set([]);
    this.onlyInStock.set(false);
  }
}
