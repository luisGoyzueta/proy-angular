import { DOCUMENT, Injectable, InjectionToken, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

export interface ThemeConfig {
  defaultMode: ThemeMode;
  defaultAccent: string;
}

export const THEME_DEFAULTS = new InjectionToken<ThemeConfig>('THEME_DEFAULTS');

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly defaults = inject(THEME_DEFAULTS, { optional: true }) ?? {
    defaultMode: 'light',
    defaultAccent: '#0284c7',
  };

  private readonly modeSignal = signal<ThemeMode>(this.defaults.defaultMode);
  private readonly accentSignal = signal<string>(this.defaults.defaultAccent);

  readonly mode = this.modeSignal.asReadonly();
  readonly accent = this.accentSignal.asReadonly();

  constructor() {
    effect(() => {
      const root = this.document.documentElement;
      root.dataset['theme'] = this.modeSignal();
      root.style.setProperty('--app-accent', this.accentSignal());
    });
  }

  setMode(mode: ThemeMode): void {
    this.modeSignal.set(mode);
  }

  setAccent(color: string): void {
    this.accentSignal.set(color);
  }
}
