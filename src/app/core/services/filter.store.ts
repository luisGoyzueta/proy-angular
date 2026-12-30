import { Injectable, computed, signal } from '@angular/core';

export type TaskStatus = 'all' | 'todo' | 'done';
export type TaskCategory = 'all' | 'UI' | 'Frontend';

export interface TaskItem {
  id: string;
  title: string;
  category: 'UI' | 'Frontend';
  status: 'todo' | 'done';
}

export interface SavedView {
  id: string;
  name: string;
  category: TaskCategory;
  status: TaskStatus;
}

export interface FilterChip {
  key: 'category' | 'status';
  label: string;
}

const INITIAL_TASKS: TaskItem[] = [
  { id: '1', title: 'Tokens de color en Figma', category: 'UI', status: 'done' },
  { id: '2', title: 'Modal de confirmación standalone', category: 'Frontend', status: 'done' },
  { id: '3', title: 'Diseño de tarjetas de métricas', category: 'UI', status: 'todo' },
  { id: '4', title: 'Store reactivo con Signals', category: 'Frontend', status: 'todo' },
];

@Injectable({
  providedIn: 'root',
})
export class FilterStore {
  private readonly tasksSignal = signal<TaskItem[]>(INITIAL_TASKS);
  private readonly categorySignal = signal<TaskCategory>('all');
  private readonly statusSignal = signal<TaskStatus>('all');
  private readonly savedViewsSignal = signal<SavedView[]>([]);

  readonly category = this.categorySignal.asReadonly();
  readonly status = this.statusSignal.asReadonly();
  readonly savedViews = this.savedViewsSignal.asReadonly();

  readonly filteredItems = computed(() => {
    const cat = this.categorySignal();
    const st = this.statusSignal();

    return this.tasksSignal().filter((task) => {
      const matchCategory = cat === 'all' || task.category === cat;
      const matchStatus = st === 'all' || task.status === st;
      return matchCategory && matchStatus;
    });
  });

  readonly activeChips = computed<FilterChip[]>(() => {
    const chips: FilterChip[] = [];
    if (this.categorySignal() !== 'all') {
      chips.push({ key: 'category', label: `Categoría: ${this.categorySignal()}` });
    }
    if (this.statusSignal() !== 'all') {
      const label = this.statusSignal() === 'todo' ? 'Pendiente' : 'Completado';
      chips.push({ key: 'status', label: `Estado: ${label}` });
    }
    return chips;
  });

  readonly filterSummary = computed(() =>
    this.activeChips()
      .map((c) => c.label)
      .join(' · '),
  );

  setCategory(category: TaskCategory): void {
    this.categorySignal.set(category);
  }

  setStatus(status: TaskStatus): void {
    this.statusSignal.set(status);
  }

  clearFilter(key: 'category' | 'status'): void {
    if (key === 'category') {
      this.categorySignal.set('all');
    } else {
      this.statusSignal.set('all');
    }
  }

  saveCurrentView(name: string): void {
    const clean = name.trim();
    if (!clean) return;

    const view: SavedView = {
      id: crypto.randomUUID(),
      name: clean,
      category: this.categorySignal(),
      status: this.statusSignal(),
    };

    this.savedViewsSignal.update((views) => [...views, view]);
  }

  applyView(view: SavedView): void {
    this.categorySignal.set(view.category);
    this.statusSignal.set(view.status);
  }
}
