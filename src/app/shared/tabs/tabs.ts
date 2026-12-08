import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  computed,
  contentChildren,
  effect,
  input,
  model,
  viewChildren,
} from '@angular/core';
import { TabPanelComponent } from './tab-panel.component';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
})
export class Tabs {
  readonly ariaLabel = input<string>('Secciones');
  readonly activeTab = model<string>('');

  readonly panels = contentChildren(TabPanelComponent);
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabBtn');

  readonly activePanel = computed(() => {
    const currentId = this.activeTab();
    return this.panels().find((p) => p.id() === currentId) ?? null;
  });

  constructor() {
    // Seleccionar automáticamente la primera pestaña habilitada si activeTab está vacío o no existe
    effect(() => {
      const allPanels = this.panels();
      const current = this.activeTab();
      const existsAndEnabled = allPanels.some((p) => p.id() === current && !p.disabled());

      if (!existsAndEnabled && allPanels.length > 0) {
        const firstEnabled = allPanels.find((p) => !p.disabled());
        if (firstEnabled) {
          this.activeTab.set(firstEnabled.id());
        }
      }
    });
  }

  selectTab(panel: TabPanelComponent): void {
    if (panel.disabled()) return;
    this.activeTab.set(panel.id());
  }

  onTabListKeyDown(event: KeyboardEvent): void {
    const enabledPanels = this.panels().filter((p) => !p.disabled());
    if (enabledPanels.length === 0) return;

    const currentIndex = enabledPanels.findIndex((p) => p.id() === this.activeTab());
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % enabledPanels.length;
        break;
      case 'ArrowLeft':
        nextIndex = currentIndex <= 0 ? enabledPanels.length - 1 : currentIndex - 1;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = enabledPanels.length - 1;
        break;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetPanel = enabledPanels[nextIndex];
      this.activeTab.set(targetPanel.id());
      this.focusTabButton(targetPanel.id());
    }
  }

  private focusTabButton(panelId: string): void {
    const targetId = `tab-${panelId}`;
    const btn = this.tabButtons().find((ref) => ref.nativeElement.id === targetId);
    btn?.nativeElement.focus();
  }
}
