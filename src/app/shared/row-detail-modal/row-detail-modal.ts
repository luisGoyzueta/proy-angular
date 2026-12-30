import { Component, input, model } from '@angular/core';
import { ComponentRow } from '../../core/services/pagination.store';

@Component({
  selector: 'app-row-detail-modal',
  standalone: true,
  templateUrl: './row-detail-modal.html',
  styleUrl: './row-detail-modal.scss',
})
export class RowDetailModal {
  readonly isOpen = model<boolean>(false);
  readonly item = input<ComponentRow | null>(null);
}
