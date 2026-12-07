import {
  Component,
  ElementRef,
  Injectable,
  InjectionToken,
  inject,
  signal,
  viewChild,
} from '@angular/core';

interface BookingApi {
  cancel(id: string): Promise<void>;
}

const BOOKING_API = new InjectionToken<BookingApi>('BOOKING_API');

@Injectable()
class FakeBookingApi implements BookingApi {
  private attempts = 0;

  async cancel(_id: string): Promise<void> {
    const attempt = ++this.attempts;
    await new Promise<void>((resolve) => setTimeout(resolve, 800));
    if (attempt === 1) throw new Error('Fallo simulado');
  }
}

@Component({
  selector: 'app-reservation-cancel',
  standalone: true,
  imports: [],
  providers: [{ provide: BOOKING_API, useClass: FakeBookingApi }],
  templateUrl: './reservation-cancel.html',
  styleUrl: './reservation-cancel.scss',
})
export class ReservationCancel {
  private readonly api = inject(BOOKING_API);
  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly opener = viewChild.required<ElementRef<HTMLButtonElement>>('opener');

  readonly pending = signal(false);
  readonly cancelled = signal(false);
  readonly error = signal('');
  readonly pageStatus = signal('');

  open(): void {
    // TODO: protege la apertura, limpia mensajes y abre el diálogo.
    const dialog = this.dialogRef().nativeElement;
    if (this.pending() || this.cancelled() || dialog.open) return;

    this.error.set('');
    this.pageStatus.set('');
    dialog.showModal();
  }

  async confirm(): Promise<void> {
    // TODO: evita duplicados y gestiona espera, error y éxito.
    const dialog = this.dialogRef().nativeElement;
    if (this.pending() || this.cancelled() || !dialog.open) return;

    this.pending.set(true);
    this.error.set('');

    try {
      await this.api.cancel('R-204');
      this.cancelled.set(true);
      if (dialog.open) dialog.close();
      this.pageStatus.set('Reserva cancelada.');
    } catch {
      const message = 'No se pudo cancelar la reserva. Inténtalo de nuevo.';
      if (dialog.open) {
        this.error.set(message);
      } else {
        this.pageStatus.set(message);
      }
    } finally {
      this.pending.set(false);
    }
  }

  restoreFocus(): void {
    // TODO: devuelve el foco al disparador y avisa si sigue pendiente.
    this.opener().nativeElement.focus();

    if (this.pending()) {
      this.pageStatus.set('La cancelación sigue en proceso.');
    }
  }
}
