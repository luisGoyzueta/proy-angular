import { Directive, HostListener, OnDestroy, input, signal } from '@angular/core';

@Directive({
  selector: '[appCopy]',
  standalone: true,
  exportAs: 'appCopy',
})
export class CopyDirective implements OnDestroy {
  readonly appCopy = input.required<string>();

  private readonly copiedSignal = signal<boolean>(false);
  readonly copied = this.copiedSignal.asReadonly();

  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  @HostListener('click')
  async onClick(): Promise<void> {
    const text = this.appCopy();
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      this.copiedSignal.set(true);

      if (this.resetTimer) {
        clearTimeout(this.resetTimer);
      }

      this.resetTimer = setTimeout(() => {
        this.copiedSignal.set(false);
        this.resetTimer = null;
      }, 2000);
    } catch {
      this.copiedSignal.set(false);
    }
  }

  ngOnDestroy(): void {
    if (this.resetTimer) {
      clearTimeout(this.resetTimer);
    }
  }
}
