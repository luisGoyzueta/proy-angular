import { Injectable, computed, effect, signal } from '@angular/core';

export interface QuoteItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

const STORAGE_KEY = 'angular_course_quote_v1';

@Injectable({
  providedIn: 'root',
})
export class QuoteStore {
  private readonly itemsSignal = signal<QuoteItem[]>(this.loadFromStorage());

  readonly items = this.itemsSignal.asReadonly();

  readonly totalItems = computed(() => this.itemsSignal().reduce((acc, item) => acc + item.qty, 0));

  readonly subtotal = computed(() =>
    this.itemsSignal().reduce((acc, item) => acc + item.price * item.qty, 0),
  );

  readonly discount = computed(() => {
    const sub = this.subtotal();
    return sub >= 200 ? sub * 0.15 : 0;
  });

  readonly total = computed(() => this.subtotal() - this.discount());

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.itemsSignal()));
      } catch {
        // Ignorar errores si el almacenamiento está restringido
      }
    });
  }

  addItem(item: Omit<QuoteItem, 'qty'>): void {
    this.itemsSignal.update((current) => {
      const existing = current.find((i) => i.id === item.id);
      if (existing) {
        return current.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...current, { ...item, qty: 1 }];
    });
  }

  updateQty(id: string, delta: number): void {
    this.itemsSignal.update((current) =>
      current.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0),
    );
  }

  clear(): void {
    this.itemsSignal.set([]);
  }

  private loadFromStorage(): QuoteItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as QuoteItem[]) : [];
    } catch {
      return [];
    }
  }
}
