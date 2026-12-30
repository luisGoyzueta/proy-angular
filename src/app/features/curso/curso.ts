import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ModalService } from './confirm-modal/modal.service';
import { ConfirmModal } from './confirm-modal/confirm-modal';
import { SettingsModal } from './settings-modal/settings-modal';
import { DialogService } from './dialog/dialog.service';
import { DialogComponent, EditProfileData } from './dialog/dialog';
//import { FeeRulesMaintenanceComponent } from './fee-rules-maintenance/fee-rules-maintenance.component';
import { FilterDrawerComponent } from '../../shared/filters/filter-drawer.component';
import { AllyPrefs } from '../../shared/ally-prefs/ally-prefs';
import { Search } from '../search/search';
import { ReservationCancel } from '../reservation-cancel/reservation-cancel';
import { Drawer } from '../../shared/drawer/drawer';
import { ActionMenu, type ActionMenuItem } from '../../shared/action-menu/action-menu';
import { StackedModal } from '../../shared/stacked-modal/stacked-modal';
import { Tabs } from '../../shared/tabs/tabs';
import { TabPanelComponent } from '../../shared/tabs/tab-panel.component';
import { TooltipDirective } from '../../shared/tooltip/tooltip.directive';
import { WizardStep } from '../../shared/wizard-step/wizard-step';
import { WizardModalComponent } from '../../shared/wizard-step/wizard-modal.component';
import { CatalogStore } from '../../shared/batch-delete-modal/catalog.store';
import { BatchDeleteModal } from '../../shared/batch-delete-modal/batch-delete-modal';
import { SearchModal } from '../../shared/search-modal/search-modal';
import { SearchResult } from '../../core/services/search.service';
import { InviteEntry } from '../../shared/invite-team-modal/invite-team-modal';
import { InviteTeamModal } from '../../shared/invite-team-modal/invite-team-modal';
import { DesignToken, TokenEditorModal } from '../../shared/token-editor-modal/token-editor-modal';
import { DetailModal } from '../../shared/detail-modal/detail-modal';
import { QuoteStore } from '../../core/services/quote.store';
import { QuoteModal } from '../../shared/quote-modal/quote-modal';
import { ExportTokensModal, TokenItem } from '../../shared/export-tokens-modal/export-tokens-modal';
import { THEME_DEFAULTS, ThemeService } from '../../core/services/theme.service';
import { ThemeModal } from '../../shared/theme-modal/theme-modal';
import { ImageUploadModal } from '../../shared/image-upload-modal/image-upload-modal';
import { Accordion } from '../../shared/accordion/accordion';
import { AccordionItem } from '../../shared/accordion/accordion-item';
import { LayoutHistoryStore } from '../../core/services/layout-history.store';
import { LayoutEditorModal } from '../../shared/layout-editor-modal/layout-editor-modal';
import { FilterStore } from '../../core/services/filter.store';
import { SaveViewModal } from '../../shared/save-view-modal/save-view-modal';
import { ComponentRow, PaginationStore } from '../../core/services/pagination.store';
import { RowDetailModal } from '../../shared/row-detail-modal/row-detail-modal';
import { BookingModal, BookingPayload } from '../../shared/booking-modal/booking-modal';

@Component({
  selector: 'app-curso',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ConfirmModal,
    SettingsModal,
    FilterDrawerComponent,
    AllyPrefs,
    Search,
    ReservationCancel,
    Drawer,
    ActionMenu,
    StackedModal,
    Tabs,
    TabPanelComponent,
    TooltipDirective,
    WizardModalComponent,
    WizardStep,
    BatchDeleteModal,
    SearchModal,
    InviteTeamModal,
    TokenEditorModal,
    DetailModal,
    QuoteModal,
    ExportTokensModal,
    ThemeModal,
    ImageUploadModal,
    Accordion,
    AccordionItem,
    LayoutEditorModal,
    SaveViewModal,
    RowDetailModal,
    BookingModal,
  ],
  providers: [
    {
      provide: THEME_DEFAULTS,
      useValue: { defaultMode: 'light', defaultAccent: '#7c3aed' },
    },
  ],
  templateUrl: './curso.html',
  styleUrl: './curso.scss',
})
export class Curso {
  /**
   * TODO: Implementar un modal de confirmación accesible con standalone e inject()
   * que permita abrir y cerrar el modal desde un botón de eliminar.
   * Al cerrar el modal, el foco debe regresar al botón que lo abrió.
   */
  readonly modalService = inject(ModalService);
  /* Fin */

  /**
   * TODO: Implementar un modal de Directiva Standalone de Focus Trap para Diálogos y Drawers
   * que permita abrir y cerrar el modal desde un botón de configuración.
   * Al cerrar el modal, el foco debe regresar al botón que lo abrió.
   * Se debe usar signal() para controlar la visibilidad del modal.
   * Se debe usar @HostListener('document:keydown.escape') para cerrar el modal con la tecla Escape.
   */
  readonly modalVisible = signal(false);
  private settingsTrigger?: HTMLElement;

  openModal(trigger?: HTMLElement): void {
    this.settingsTrigger = trigger;
    this.modalVisible.set(true);
  }

  closeModal(): void {
    this.modalVisible.set(false);
    this.settingsTrigger?.focus();
  }
  /* Fin */

  /**
   * TODO: Implementar un servicio de diálogos dinámicos con InjectionToken y Standalone
   * para abrir el componente DialogComponent y pasarle datos dinámicos.
   * El servicio debe retornar un DialogRef que permita suscribirse al evento afterClosed()
   * para obtener los datos actualizados del usuario.
   */
  private readonly dialogService = inject(DialogService);

  openEdit(trigger: HTMLElement): void {
    const dialogRef = this.dialogService.open<DialogComponent, EditProfileData, EditProfileData>(
      DialogComponent,
      {
        data: { userName: 'lgoyzueta', role: 'Lead Product Designer' },
        triggerElement: trigger,
      },
    );

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Datos actualizados:', result);
      }
    });
  }
  /* Fin */

  readonly filtersOpen = signal<boolean>(false);

  applyFilters(): void {
    this.filtersOpen.set(false);
  }

  readonly menuItems: ActionMenuItem[] = [
    { id: 'editar', label: 'Editar' },
    { id: 'eliminar', label: 'Eliminar', destructive: true },
    { id: 'compartir', label: 'Compartir', disabled: true },
  ];

  onMenuItemSelected(actionId: string): void {
    console.log('Acción seleccionada:', actionId);
  }

  readonly stackedModalLevel = signal<0 | 1 | 2>(0);
  readonly pestanaActiva = signal<string>('general');

  readonly wizardAbierto = signal<boolean>(false);
  readonly nombreProyecto = signal<string>('');
  readonly aceptaTerminos = signal<boolean>(false);

  onWizardCompletado(): void {
    console.log('Proyecto creado:', this.nombreProyecto());
    this.nombreProyecto.set('');
    this.aceptaTerminos.set(false);
  }

  readonly store = inject(CatalogStore);
  readonly modalAbierto = signal<boolean>(false);

  onConfirmarEliminacion(): void {
    this.store.deleteSelected();
  }

  readonly buscadorAbierto = signal<boolean>(false);
  readonly ultimoSeleccionado = signal<SearchResult | null>(null);

  onSeleccionarResultado(item: SearchResult): void {
    this.ultimoSeleccionado.set(item);
  }

  readonly modalInvitar = signal<boolean>(false);
  readonly invitados = signal<InviteEntry[]>([]);

  onGuardarInvitaciones(lista: InviteEntry[]): void {
    this.invitados.update((actual) => [...actual, ...lista]);
  }

  readonly tokens = signal<DesignToken[]>([
    { id: 't1', name: 'color-primary', value: '#0284c7' },
    { id: 't2', name: 'color-danger', value: '#dc2626' },
    { id: 't3', name: 'color-surface', value: '#f8fafc' },
  ]);

  //readonly modalAbierto = signal<boolean>(false);
  readonly tokenSeleccionado = signal<DesignToken | null>(null);
  abrirEditor(token: DesignToken): void {
    this.tokenSeleccionado.set(token);
    this.modalAbierto.set(true);
  }
  onGuardarToken(actualizado: DesignToken): void {
    this.tokens.update((lista) => lista.map((t) => (t.id === actualizado.id ? actualizado : t)));
  }

  //readonly modalAbierto = signal<boolean>(false);
  readonly idSeleccionado = signal<string | null>(null);
  verDetalle(id: string): void {
    this.idSeleccionado.set(id);
    this.modalAbierto.set(true);
  }

  readonly quoteStore = inject(QuoteStore);
  readonly servicios = [
    { id: 's1', name: 'Auditoría UX/UI', price: 120 },
    { id: 's2', name: 'Sistema de Diseño Figma', price: 150 },
    { id: 's3', name: 'Maquetación Angular', price: 90 },
  ];

  readonly modalExportar = signal<boolean>(false);
  readonly tokensv2 = signal<TokenItem[]>([
    { name: 'color-primary', value: '#0284c7' },
    { name: 'color-surface', value: '#f8fafc' },
    { name: 'radius-md', value: '12px' },
  ]);

  readonly themeService = inject(ThemeService);
  readonly modalTema = signal<boolean>(false);

  readonly modalSubida = signal<boolean>(false);
  readonly archivoSubido = signal<string | null>(null);

  onImagenSubida(file: File): void {
    const sizeKb = (file.size / 1024).toFixed(1);
    this.archivoSubido.set(`${file.name} (${sizeKb} KB)`);
  }

  readonly permitirMultiples = signal<boolean>(false);
  readonly seccionesAbiertas = signal<string[]>(['tokens']);

  readonly historyStore = inject(LayoutHistoryStore);
  readonly editorAbierto = signal<boolean>(false);

  readonly filterStore = inject(FilterStore);
  readonly modalGuardar = signal<boolean>(false);

  onVistaGuardada(nombre: string): void {
    this.filterStore.saveCurrentView(nombre);
  }

  readonly storev2 = inject(PaginationStore);
  readonly modalDetalle = signal<boolean>(false);
  readonly filaSeleccionada = signal<ComponentRow | null>(null);

  abrirDetalle(row: ComponentRow): void {
    this.filaSeleccionada.set(row);
    this.modalDetalle.set(true);
  }

  readonly modalReserva = signal<boolean>(false);
  readonly ultimaReserva = signal<BookingPayload | null>(null);

  onConfirmarReserva(data: BookingPayload): void {
    this.ultimaReserva.set(data);
  }
}
