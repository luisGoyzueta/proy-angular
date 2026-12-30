import { InjectionToken } from '@angular/core';

export interface AccordionContext {
  isExpanded(id: string): boolean;
  toggle(id: string): void;
}

export const ACCORDION_CONTEXT = new InjectionToken<AccordionContext>('ACCORDION_CONTEXT');
