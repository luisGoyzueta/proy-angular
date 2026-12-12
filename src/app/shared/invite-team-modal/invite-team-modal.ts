import { Component, computed, inject, model, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

export interface InviteEntry {
  email: string;
  role: 'editor' | 'viewer';
}

@Component({
  selector: 'app-invite-team-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './invite-team-modal.html',
  styleUrl: './invite-team-modal.scss',
})
export class InviteTeamModal {
  readonly isOpen = model<boolean>(false);
  readonly submitted = output<InviteEntry[]>();

  private readonly fb = inject(NonNullableFormBuilder);

  readonly form = this.fb.group({
    invites: this.fb.array([this.createRow()]),
  });

  private readonly formStatus = toSignal(this.form.statusChanges, {
    initialValue: this.form.status,
  });

  readonly isFormValid = computed(() => this.formStatus() === 'VALID');

  get invites() {
    return this.form.controls.invites;
  }

  private createRow() {
    return this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      role: this.fb.control<'editor' | 'viewer'>('editor'),
    });
  }

  addRow(): void {
    this.invites.push(this.createRow());
  }

  removeRow(index: number): void {
    if (this.invites.length > 1) {
      this.invites.removeAt(index);
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitted.emit(this.invites.getRawValue());
    this.close();
  }

  close(): void {
    this.isOpen.set(false);
    this.invites.clear();
    this.invites.push(this.createRow());
  }
}
