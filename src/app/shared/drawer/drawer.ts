import {
  Component,
  DOCUMENT,
  ElementRef,
  afterRenderEffect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';

const scrollLocks = new WeakMap<
  Document,
  {
    count: number;
    restore: () => void;
  }
>();

function lockScroll(document: Document): () => void {
  let lock = scrollLocks.get(document);
  if (!lock) {
    const previous = [document.documentElement, document.body].flatMap((el) =>
      ['overflow-x', 'overflow-y'].map((property) => ({
        style: el.style,
        property,
        value: el.style.getPropertyValue(property),
        priority: el.style.getPropertyPriority(property),
      })),
    );

    for (const { style, property } of previous) {
      style.setProperty(property, 'hidden', 'important');
    }

    lock = {
      count: 0,
      restore: () => {
        for (const { style, property, value, priority } of previous) {
          if (value) style.setProperty(property, value, priority);
          else style.removeProperty(property);
        }
      },
    };
    scrollLocks.set(document, lock);
  }

  const current = lock;
  current.count++;
  return () => {
    if (--current.count !== 0) return;
    current.restore();
    scrollLocks.delete(document);
  };
}

@Component({
  selector: 'app-drawer',
  standalone: true,
  imports: [],
  templateUrl: './drawer.html',
  styleUrl: './drawer.scss',
})
export class Drawer {
  readonly isOpen = model(false);
  readonly ariaLabel = input('Panel lateral');
  startedOnBackdrop = false;

  private readonly document = inject(DOCUMENT);
  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterRenderEffect((onCleanup) => {
      const dialog = this.dialogRef()?.nativeElement;
      if (!dialog || !this.isOpen()) return;

      const opener = this.document.activeElement as HTMLElement | null;
      this.startedOnBackdrop = false;
      dialog.showModal();
      const unlock = lockScroll(this.document);

      onCleanup(() => {
        if (dialog.open) dialog.close();
        unlock();
        if (opener?.isConnected) opener.focus({ preventScroll: true });
      });
    });
  }

  close(): void {
    this.isOpen.set(false);
  }

  onEscape(event: Event): void {
    event.preventDefault();
    this.close();
  }

  onBackdropClick(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (this.startedOnBackdrop && event.target === dialog) this.close();
    this.startedOnBackdrop = false;
  }
}
