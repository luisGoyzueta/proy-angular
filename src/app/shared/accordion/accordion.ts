import { Component, forwardRef, input, model } from '@angular/core';
import { ACCORDION_CONTEXT,AccordionContext } from '../../core/services/accordion.tokens';

@Component({
  selector: 'app-accordion',
  providers: [
    {
      provide: ACCORDION_CONTEXT,
      useExisting: forwardRef(() => Accordion),
    },
  ],
  standalone: true,
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
})
export class Accordion implements AccordionContext {
  readonly multiple = input<boolean>(false);
  readonly expandedIds = model<string[]>([]);

  isExpanded(id: string): boolean {
    return this.expandedIds().includes(id);
  }

  toggle(id: string): void {
    const isOpen = this.isExpanded(id);

    if (this.multiple()) {
      this.expandedIds.update((ids) => (isOpen ? ids.filter((item) => item !== id) : [...ids, id]));
      return;
    }

    this.expandedIds.set(isOpen ? [] : [id]);
  }
}
