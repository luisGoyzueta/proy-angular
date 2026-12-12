import { Component, effect, inject, input, model } from '@angular/core';
import { ComponentDetailService } from '../../core/services/detail.service';

@Component({
  selector: 'app-detail-modal',
  standalone: true,
  templateUrl: './detail-modal.html',
  styleUrl: './detail-modal.scss',
})
export class DetailModal {
  readonly isOpen = model<boolean>(false);
  readonly itemId = input<string | null>(null);

  readonly detailService = inject(ComponentDetailService);

  constructor() {
    effect(() => {
      const open = this.isOpen();
      const id = this.itemId();
      if (open && id) {
        this.detailService.loadById(id);
      }
    });
  }

  retry(): void {
    const id = this.itemId();
    if (id) {
      this.detailService.loadById(id, true);
    }
  }
}
