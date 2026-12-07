import {
  Component,
  DOCUMENT,
  ElementRef,
  HostListener,
  effect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
@Component({
  selector: 'app-drawer',
  standalone: true,
  imports: [],
  templateUrl: './drawer.html',
  styleUrl: './drawer.scss',
})
export class Drawer {
  readonly isOpen = model<boolean>(false);
  readonly ariaLabel = input<string>('Panel lateral');

  private readonly document = inject(DOCUMENT);
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');
  private triggerElement: HTMLElement | null = null;

  constructor() {
    effect((onCleanup) => {
      const open = this.isOpen();

      if (open) {
        this.triggerElement = this.document.activeElement as HTMLElement | null;
        const previousOverflow = this.document.body.style.overflow;
        this.document.body.style.overflow = 'hidden';

        setTimeout(() => this.closeButton()?.nativeElement.focus(), 0);

        onCleanup(() => {
          this.document.body.style.overflow = previousOverflow;
          this.triggerElement?.focus();
          this.triggerElement = null;
        });
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen()) {
      this.close();
    }
  }

  close(): void {
    this.isOpen.set(false);
  }
}
