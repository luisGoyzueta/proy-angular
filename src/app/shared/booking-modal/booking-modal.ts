import { Component, inject, model, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SegmentOption, SegmentedControl } from '../segmented-control/segmented-control';

export interface BookingPayload {
  clientName: string;
  plan: string;
}

@Component({
  selector: 'app-booking-modal',
  standalone: true,
  imports: [ReactiveFormsModule, SegmentedControl],
  templateUrl: './booking-modal.html',
  styleUrl: './booking-modal.scss',
})
export class BookingModal {
  readonly isOpen = model<boolean>(false);
  readonly confirmed = output<BookingPayload>();

  private readonly fb = inject(NonNullableFormBuilder);

  readonly planOptions: SegmentOption[] = [
    { value: 'starter', label: 'Starter' },
    { value: 'pro', label: 'Pro' },
    { value: 'enterprise', label: 'Enterprise' },
  ];

  readonly form = this.fb.group({
    clientName: ['', Validators.required],
    plan: ['pro'],
  });

  onSubmit(): void {
    if (this.form.invalid) return;
    this.confirmed.emit(this.form.getRawValue());
    this.close();
  }

  close(): void {
    this.isOpen.set(false);
    this.form.reset({ clientName: '', plan: 'pro' });
  }
}
