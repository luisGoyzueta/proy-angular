import { Component, computed, inject, input } from '@angular/core';
import { ACCORDION_CONTEXT } from '../../core/services/accordion.tokens';

@Component({
  selector: 'app-accordion-item',
  standalone: true,
  template: `
    <div class="accordion-item">
      <button type="button" class="item-header" (click)="toggle()">
        <span>{{ title() }}</span>
        <span class="icon">{{ expanded() ? '−' : '+' }}</span>
      </button>

      @if (expanded()) {
        <div class="item-body">
          <ng-content />
        </div>
      }
    </div>
  `,
  styles: [
    `
      .accordion-item {
        border-bottom: 1px solid #e2e8f0;
      }
      .accordion-item:last-child {
        border-bottom: none;
      }
      .item-header {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.9rem 1rem;
        background: #ffffff;
        border: none;
        font-size: 0.95rem;
        font-weight: 600;
        color: #0f172a;
        cursor: pointer;
        text-align: left;
      }
      .item-header:hover {
        background: #f8fafc;
      }
      .icon {
        font-size: 1.1rem;
        color: #64748b;
      }
      .item-body {
        padding: 0 1rem 1rem;
        font-size: 0.875rem;
        color: #475569;
        line-height: 1.5;
      }
    `,
  ],
})

export class AccordionItem {
  readonly id = input.required<string>();
  readonly title = input.required<string>();

  private readonly context = inject(ACCORDION_CONTEXT);
  readonly expanded = computed(() => this.context.isExpanded(this.id()));

  toggle(): void {
    this.context.toggle(this.id());
  }
}
