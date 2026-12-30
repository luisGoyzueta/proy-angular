import { Injectable, computed, signal } from '@angular/core';

export interface LayoutBlock {
  id: string;
  label: string;
}

const INITIAL_BLOCKS: LayoutBlock[] = [
  { id: 'b1', label: 'Navbar' },
  { id: 'b2', label: 'Hero Section' },
];

@Injectable({
  providedIn: 'root',
})
export class LayoutHistoryStore {
  private readonly pastSignal = signal<LayoutBlock[][]>([]);
  private readonly presentSignal = signal<LayoutBlock[]>(INITIAL_BLOCKS);
  private readonly futureSignal = signal<LayoutBlock[][]>([]);

  readonly blocks = this.presentSignal.asReadonly();
  readonly canUndo = computed(() => this.pastSignal().length > 0);
  readonly canRedo = computed(() => this.futureSignal().length > 0);

  addBlock(label: string): void {
    const clean = label.trim();
    if (!clean) return;

    const next = [...this.presentSignal(), { id: crypto.randomUUID(), label: clean }];
    this.commit(next);
  }

  removeBlock(id: string): void {
    const next = this.presentSignal().filter((b) => b.id !== id);
    this.commit(next);
  }

  undo(): void {
    const past = this.pastSignal();
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const current = this.presentSignal();

    this.pastSignal.set(past.slice(0, -1));
    this.presentSignal.set(previous);
    this.futureSignal.update((future) => [current, ...future]);
  }

  redo(): void {
    const future = this.futureSignal();
    if (future.length === 0) return;

    const [next, ...rest] = future;
    const current = this.presentSignal();

    this.pastSignal.update((past) => [...past, current]);
    this.presentSignal.set(next);
    this.futureSignal.set(rest);
  }

  private commit(nextState: LayoutBlock[]): void {
    this.pastSignal.update((past) => [...past, this.presentSignal()]);
    this.presentSignal.set(nextState);
    this.futureSignal.set([]);
  }
}
