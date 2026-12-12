import { Component, input, linkedSignal, model, output } from '@angular/core';

export interface DesignToken {
  id: string;
  name: string;
  value: string;
}

@Component({
  selector: 'app-token-editor-modal',
  templateUrl: './token-editor-modal.html',
  styleUrl: './token-editor-modal.scss',
})
export class TokenEditorModal {
  readonly isOpen = model<boolean>(false);
  readonly token = input.required<DesignToken>();
  readonly saved = output<DesignToken>();

  readonly draft = linkedSignal(() => ({ ...this.token() }));

  updateName(name: string): void {
    this.draft.update((current) => ({ ...current, name }));
  }

  updateValue(value: string): void {
    this.draft.update((current) => ({ ...current, value }));
  }

  save(): void {
    this.saved.emit(this.draft());
    this.isOpen.set(false);
  }

  cancel(): void {
    this.draft.set({ ...this.token() });
    this.isOpen.set(false);
  }
}
