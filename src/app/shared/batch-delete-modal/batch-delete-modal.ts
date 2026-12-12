import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-batch-delete-modal',
  standalone: true,
  imports: [],
  templateUrl: './batch-delete-modal.html',
  styleUrl: './batch-delete-modal.scss',
})
export class BatchDeleteModal {
  readonly isOpen = model<boolean>(false);
  readonly count = input.required<number>();
  readonly confirmed = output<void>();

  confirmDelete(): void {
    this.confirmed.emit();
    this.isOpen.set(false);
  }
}
