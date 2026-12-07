// filter-drawer.component.ts
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { FilterStoreService } from './filter-store.service';

@Component({
  selector: 'app-filter-drawer',
  standalone: true,
  imports: [DrawerModule, ButtonModule],
  templateUrl: './filter-drawer.html',
  styleUrl: './filter-drawer.scss',
})
export class FilterDrawerComponent {
  protected readonly store = inject(FilterStoreService);
  protected readonly drawerOpen = signal(false);
  private readonly triggerBtn = viewChild<ElementRef<HTMLButtonElement>>('triggerBtn');

  openDrawer(): void {
    this.drawerOpen.set(true);
  }

  restoreFocus(): void {
    // TODO: Devolver el foco al botón disparador cuando se cierra el drawer
    queueMicrotask(() => this.triggerBtn()?.nativeElement.focus());
  }
}
