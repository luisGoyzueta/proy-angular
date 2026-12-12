import { Injectable, signal } from '@angular/core';

export interface ComponentSpec {
  id: string;
  name: string;
  version: string;
  description: string;
  dependencies: string[];
}

export interface DetailState {
  loading: boolean;
  error: string | null;
  data: ComponentSpec | null;
}

const MOCK_SPECS: Record<string, ComponentSpec> = {
  btn: {
    id: 'btn',
    name: 'Button Primary',
    version: '2.4.0',
    description: 'Botón principal para acciones primarias de confirmación y envío.',
    dependencies: ['tokens-color', 'tokens-spacing'],
  },
  modal: {
    id: 'modal',
    name: 'Modal Dialog',
    version: '1.8.2',
    description: 'Contenedor superpuesto para flujos de edición y confirmación.',
    dependencies: ['overlay-backdrop', 'btn'],
  },
};

@Injectable({
  providedIn: 'root',
})
export class ComponentDetailService {
  private readonly cache = new Map<string, ComponentSpec>();
  private readonly stateSignal = signal<DetailState>({
    loading: false,
    error: null,
    data: null,
  });

  readonly state = this.stateSignal.asReadonly();

  async loadById(id: string, forceRefresh = false): Promise<void> {
    if (!forceRefresh && this.cache.has(id)) {
      this.stateSignal.set({
        loading: false,
        error: null,
        data: this.cache.get(id)!,
      });
      return;
    }

    this.stateSignal.set({ loading: true, error: null, data: null });

    try {
      const spec = await this.fetchMockSpec(id);
      this.cache.set(id, spec);
      this.stateSignal.set({ loading: false, error: null, data: spec });
    } catch (err) {
      this.stateSignal.set({
        loading: false,
        error: err instanceof Error ? err.message : 'Error al cargar el detalle.',
        data: null,
      });
    }
  }

  private fetchMockSpec(id: string): Promise<ComponentSpec> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const found = MOCK_SPECS[id];
        if (!found) {
          reject(new Error(`No se pudo obtener la especificación para "${id}".`));
          return;
        }
        resolve(found);
      }, 600);
    });
  }
}
