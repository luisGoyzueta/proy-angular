import { Component, inject, model, signal } from '@angular/core';
import { LayoutHistoryStore } from '../../core/services/layout-history.store';

@Component({
  selector: 'app-layout-editor-modal',
  imports: [],
  standalone: true,
  templateUrl: './layout-editor-modal.html',
  styleUrl: './layout-editor-modal.scss',
})
export class LayoutEditorModal {
  readonly isOpen = model<boolean>(false);
  readonly store = inject(LayoutHistoryStore);
  readonly newLabel = signal<string>('');

  onAdd(event: Event): void {
    event.preventDefault();
    this.store.addBlock(this.newLabel());
    this.newLabel.set('');
  }
}
