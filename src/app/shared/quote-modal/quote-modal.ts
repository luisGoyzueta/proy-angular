import { CurrencyPipe } from '@angular/common';
import { Component, inject, model } from '@angular/core';
import { QuoteStore } from '../../core/services/quote.store';

@Component({
  selector: 'app-quote-modal',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './quote-modal.html',
  styleUrl: './quote-modal.scss',
})
export class QuoteModal {
  readonly isOpen = model<boolean>(false);
  readonly store = inject(QuoteStore);
}
