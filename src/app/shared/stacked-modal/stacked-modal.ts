import {
  Component,
  DOCUMENT,
  ElementRef,
  OnDestroy,
  OnInit,
  computed,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { ModalStackService } from './modal-stack.service';

@Component({
  selector: 'app-stacked-modal',
  standalone: true,
  imports: [],
  templateUrl: './stacked-modal.html',
  styleUrl: './stacked-modal.scss',
})
export class StackedModal {
  readonly title = input.required<string>();
  readonly closed = output<void>();

  private readonly document = inject(DOCUMENT);
  readonly stackService = inject(ModalStackService);
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');

  readonly modalId = crypto.randomUUID();
  readonly isTop = computed(() => this.stackService.isTopLayer(this.modalId));
  readonly zIndex = computed(() => this.stackService.getZIndex(this.modalId));

  private triggerElement: HTMLElement | null = null;

  ngOnInit(): void {
    this.triggerElement = this.document.activeElement as HTMLElement | null;

    this.stackService.register({
      id: this.modalId,
      close: () => this.closed.emit(),
    });

    setTimeout(() => this.closeBtn()?.nativeElement.focus(), 0);
  }

  ngOnDestroy(): void {
    this.stackService.unregister(this.modalId);
    this.triggerElement?.focus();
    this.triggerElement = null;
  }

  onBackdropClick(): void {
    if (this.isTop()) {
      this.closed.emit();
    }
  }
}
