import {
  Component,
  ElementRef,
  HostListener,
  input,
  output,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { ClickOutsideDirective } from './click-outside.directive';

export interface ActionMenuItem {
  id: string;
  label: string;
  destructive?: boolean;
  disabled?: boolean;
}

@Component({
  selector: 'app-action-menu',
  standalone: true,
  imports: [ClickOutsideDirective],
  templateUrl: './action-menu.html',
  styleUrl: './action-menu.scss',
})
export class ActionMenu {
  readonly items = input.required<ActionMenuItem[]>();
  readonly triggerLabel = input<string>('Acciones');
  readonly actionSelected = output<string>();

  readonly isOpen = signal<boolean>(false);
  readonly menuId = `action-menu-${crypto.randomUUID().slice(0, 8)}`;

  private readonly triggerBtn = viewChild<ElementRef<HTMLButtonElement>>('triggerBtn');
  private readonly menuItemBtns = viewChildren<ElementRef<HTMLButtonElement>>('menuItemBtn');

  toggleMenu(): void {
    if (this.isOpen()) {
      this.closeMenu(true);
    } else {
      this.openMenu(0);
    }
  }

  onTriggerKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.openMenu(0);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.openMenu(-1);
    }
  }

  onMenuKeyDown(event: KeyboardEvent): void {
    const enabledItems = this.getEnabledButtons();
    if (enabledItems.length === 0) return;

    const currentIndex = enabledItems.findIndex((btn) => btn === document.activeElement);

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % enabledItems.length;
        enabledItems[nextIndex].focus();
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        const prevIndex = currentIndex <= 0 ? enabledItems.length - 1 : currentIndex - 1;
        enabledItems[prevIndex].focus();
        break;
      }
      case 'Home':
        event.preventDefault();
        enabledItems[0].focus();
        break;
      case 'End':
        event.preventDefault();
        enabledItems[enabledItems.length - 1].focus();
        break;
      case 'Escape':
        event.preventDefault();
        this.closeMenu(true);
        break;
      case 'Tab':
        this.closeMenu(false);
        break;
    }
  }

  selectItem(item: ActionMenuItem): void {
    if (item.disabled) return;
    this.actionSelected.emit(item.id);
    this.closeMenu(true);
  }

  closeMenu(restoreFocus: boolean): void {
    if (!this.isOpen()) return;
    this.isOpen.set(false);
    if (restoreFocus) {
      this.triggerBtn()?.nativeElement.focus();
    }
  }

  private openMenu(targetIndex: number): void {
    this.isOpen.set(true);
    setTimeout(() => {
      const enabled = this.getEnabledButtons();
      if (enabled.length === 0) return;
      const index = targetIndex < 0 ? enabled.length - 1 : targetIndex;
      enabled[index]?.focus();
    }, 0);
  }

  private getEnabledButtons(): HTMLButtonElement[] {
    return this.menuItemBtns()
      .map((ref) => ref.nativeElement)
      .filter((btn) => !btn.disabled);
  }
}
