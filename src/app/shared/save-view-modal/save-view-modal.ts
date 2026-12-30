import { Component, input, model, output, signal } from '@angular/core';

@Component({
  selector: 'app-save-view-modal',
  standalone: true,
  templateUrl: './save-view-modal.html',
  styleUrl: './save-view-modal.scss',
})
export class SaveViewModal {
  readonly isOpen = model<boolean>(false);
  readonly summary = input.required<string>();
  readonly saved = output<string>();

  readonly viewName = signal<string>('');

  onSubmit(event: Event): void {
    event.preventDefault();
    const clean = this.viewName().trim();
    if (!clean) return;

    this.saved.emit(clean);
    this.close();
  }

  close(): void {
    this.isOpen.set(false);
    this.viewName.set('');
  }
}
