import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { DrawerModule } from 'primeng/drawer';
import { TabsModule } from 'primeng/tabs';
import { ButtonModule } from 'primeng/button';
import { A11yPrefsService, FontScale } from './a11y-prefs.service';

@Component({
  selector: 'app-ally-prefs',
  standalone: true,
  imports: [DrawerModule, TabsModule, ButtonModule],
  templateUrl: './ally-prefs.html',
  styleUrl: './ally-prefs.scss',
})
export class AllyPrefs {
  protected readonly prefs = inject(A11yPrefsService);
  protected readonly open = signal(false);
  private readonly openBtn = viewChild<ElementRef<HTMLButtonElement>>('openBtn');

  protected readonly fontOptions: { value: FontScale; label: string }[] = [
    { value: 'normal', label: 'Normal (100%)' },
    { value: 'large', label: 'Grande (115%)' },
    { value: 'xlarge', label: 'Extra grande (130%)' },
  ];

  protected readonly statusAnnouncement = computed(
    () =>
      `Texto ${this.prefs.fontScale()}, contraste ${
        this.prefs.highContrast() ? 'alto' : 'normal'
      }, movimiento ${this.prefs.reducedMotion() ? 'reducido' : 'normal'}.`,
  );

  restoreFocus(): void {
    queueMicrotask(() => this.openBtn()?.nativeElement.focus());
  }
}
