// a11y-prefs.service.ts (Solución)
import { DOCUMENT } from '@angular/common';
import { Injectable, InjectionToken, effect, inject, signal } from '@angular/core';

export type FontScale = 'normal' | 'large' | 'xlarge';

export interface A11yPrefs {
  fontScale: FontScale;
  highContrast: boolean;
  reducedMotion: boolean;
}

export const A11Y_STORAGE_KEY = new InjectionToken<string>('A11Y_STORAGE_KEY', {
  providedIn: 'root',
  factory: () => 'app_a11y_prefs_v1',
});

@Injectable({ providedIn: 'root' })
export class A11yPrefsService {
  private readonly storageKey = inject(A11Y_STORAGE_KEY);
  private readonly document = inject(DOCUMENT);

  readonly fontScale = signal<FontScale>('normal');
  readonly highContrast = signal(false);
  readonly reducedMotion = signal(false);

  constructor() {
    this.loadFromStorage();

    effect(() => {
      const prefs: A11yPrefs = {
        fontScale: this.fontScale(),
        highContrast: this.highContrast(),
        reducedMotion: this.reducedMotion(),
      };

      const root = this.document.documentElement;
      root.setAttribute('data-font-scale', prefs.fontScale);
      root.setAttribute('data-contrast', prefs.highContrast ? 'high' : 'normal');
      root.setAttribute('data-motion', prefs.reducedMotion ? 'reduced' : 'normal');

      try {
        this.document.defaultView?.localStorage.setItem(this.storageKey, JSON.stringify(prefs));
      } catch {
        // Ignorar errores de almacenamiento (modo privado o SSR)
      }
    });
  }

  reset(): void {
    this.fontScale.set('normal');
    this.highContrast.set(false);
    this.reducedMotion.set(false);
  }

  private loadFromStorage(): void {
    try {
      const raw = this.document.defaultView?.localStorage.getItem(this.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
      if (parsed.fontScale) this.fontScale.set(parsed.fontScale);
      if (typeof parsed.highContrast === 'boolean') this.highContrast.set(parsed.highContrast);
      if (typeof parsed.reducedMotion === 'boolean') this.reducedMotion.set(parsed.reducedMotion);
    } catch {
      // Mantener valores por defecto si el JSON es inválido
    }
  }
}
