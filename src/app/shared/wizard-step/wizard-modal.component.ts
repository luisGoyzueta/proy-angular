import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DOCUMENT,
  ElementRef,
  HostListener,
  computed,
  contentChildren,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { WizardStep } from './wizard-step';

@Component({
  selector: 'app-wizard-modal',
  standalone: true,
  imports: [NgTemplateOutlet],
  template: `
    @if (isOpen()) {
      <div class="backdrop" (click)="close()">
        <div
          class="wizard-card"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="modalTitle()"
          (click)="$event.stopPropagation()"
        >
          <header class="wizard-header">
            <h2>{{ modalTitle() }}</h2>
            <button type="button" class="close-btn" aria-label="Cerrar asistente" (click)="close()">
              ✕
            </button>
          </header>

          <nav aria-label="Progreso del asistente">
            <ol class="stepper">
              @for (step of steps(); track step.title(); let i = $index) {
                <li
                  class="stepper-item"
                  [class.is-active]="i === currentIndex()"
                  [class.is-done]="i < currentIndex()"
                  [attr.aria-current]="i === currentIndex() ? 'step' : null"
                >
                  <span class="step-badge">{{ i + 1 }}</span>
                  <span class="step-name">{{ step.title() }}</span>
                </li>
              }
            </ol>
          </nav>

          @if (currentStep(); as step) {
            <p class="sr-only" aria-live="polite">
              Paso {{ currentIndex() + 1 }} de {{ steps().length }}: {{ step.title() }}
            </p>

            <div class="step-content">
              <h3 #stepHeading class="step-heading" tabindex="-1">
                {{ step.title() }}
              </h3>
              <ng-container [ngTemplateOutlet]="step.stepTemplate()" />
            </div>

            <footer class="wizard-footer">
              <button
                type="button"
                class="btn-secondary"
                [disabled]="isFirstStep()"
                (click)="prev()"
              >
                Anterior
              </button>

              @if (!isLastStep()) {
                <button
                  type="button"
                  class="btn-primary"
                  [attr.aria-disabled]="!step.canProceed()"
                  (click)="next()"
                >
                  Siguiente
                </button>
              } @else {
                <button
                  type="button"
                  class="btn-primary"
                  [attr.aria-disabled]="!step.canProceed()"
                  (click)="finish()"
                >
                  Finalizar
                </button>
              }
            </footer>
          }
        </div>
      </div>
    }
  `,
  styles: [
    `
      .backdrop {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(3px);
        z-index: 80;
      }
      .wizard-card {
        background: #ffffff;
        border-radius: 14px;
        width: 92%;
        max-width: 520px;
        padding: 1.5rem;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      }
      .wizard-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
      }
      .wizard-header h2 {
        margin: 0;
        font-size: 1.15rem;
        color: #0f172a;
      }
      .close-btn {
        background: transparent;
        border: none;
        font-size: 1rem;
        cursor: pointer;
        color: #64748b;
      }
      .stepper {
        list-style: none;
        display: flex;
        gap: 0.75rem;
        padding: 0;
        margin: 0 0 1rem;
      }
      .stepper-item {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        font-size: 0.8rem;
        color: #64748b;
      }
      .step-badge {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #e2e8f0;
        color: #334155;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
      }
      .stepper-item.is-active .step-badge {
        background: #0284c7;
        color: #ffffff;
      }
      .stepper-item.is-active .step-name {
        color: #0f172a;
        font-weight: 600;
      }
      .stepper-item.is-done .step-badge {
        background: #16a34a;
        color: #ffffff;
      }
      .step-content {
        min-height: 140px;
        padding: 0.75rem 0;
      }
      .step-heading {
        margin: 0 0 0.75rem;
        font-size: 1rem;
        color: #1e293b;
        outline: none;
      }
      .wizard-footer {
        display: flex;
        justify-content: space-between;
        margin-top: 1.25rem;
        padding-top: 1rem;
        border-top: 1px solid #e2e8f0;
      }
      button {
        padding: 0.5rem 1rem;
        border-radius: 6px;
        font-weight: 500;
        cursor: pointer;
        border: none;
      }
      .btn-secondary {
        background: #f1f5f9;
        color: #334155;
      }
      .btn-secondary:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .btn-primary {
        background: #0284c7;
        color: #ffffff;
      }
      .btn-primary[aria-disabled='true'] {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
      }
    `,
  ],
})
export class WizardModalComponent {
  readonly isOpen = model<boolean>(false);
  readonly modalTitle = input<string>('Asistente de configuración');
  readonly completed = output<void>();

  private readonly document = inject(DOCUMENT);
  readonly steps = contentChildren(WizardStep);
  private readonly stepHeading = viewChild<ElementRef<HTMLHeadingElement>>('stepHeading');

  readonly currentIndex = signal<number>(0);

  readonly currentStep = computed(() => this.steps()[this.currentIndex()] ?? null);
  readonly isFirstStep = computed(() => this.currentIndex() === 0);
  readonly isLastStep = computed(() => this.currentIndex() >= this.steps().length - 1);

  private triggerElement: HTMLElement | null = null;

  constructor() {
    effect(() => {
      if (this.isOpen()) {
        this.triggerElement = this.document.activeElement as HTMLElement | null;
        this.focusStepHeading();
      } else {
        this.currentIndex.set(0);
        this.triggerElement?.focus();
        this.triggerElement = null;
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen()) {
      this.close();
    }
  }

  next(): void {
    const step = this.currentStep();
    if (!step?.canProceed() || this.isLastStep()) return;

    this.currentIndex.update((i) => i + 1);
    this.focusStepHeading();
  }

  prev(): void {
    if (this.isFirstStep()) return;

    this.currentIndex.update((i) => i - 1);
    this.focusStepHeading();
  }

  finish(): void {
    const step = this.currentStep();
    if (!step?.canProceed()) return;

    this.completed.emit();
    this.close();
  }

  close(): void {
    this.isOpen.set(false);
  }

  private focusStepHeading(): void {
    setTimeout(() => this.stepHeading()?.nativeElement.focus(), 0);
  }
}
