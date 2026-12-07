import { InjectionToken } from '@angular/core';

export interface DesignComponentItem {
  id: string;
  name: string;
  category: 'Overlay' | 'Form' | 'Data';
  wcagReady: boolean;
}

export interface CatalogSearchSource {
  search(query: string): DesignComponentItem[];
}

const DEFAULT_CATALOG: DesignComponentItem[] = [
  { id: '1', name: 'Dialog', category: 'Overlay', wcagReady: true },
  { id: '2', name: 'Drawer', category: 'Overlay', wcagReady: true },
  { id: '3', name: 'Popover', category: 'Overlay', wcagReady: true },
  { id: '4', name: 'Table', category: 'Data', wcagReady: true },
  { id: '5', name: 'AutoComplete', category: 'Form', wcagReady: true },
];

export const COMPONENT_SEARCH_SOURCE = new InjectionToken<CatalogSearchSource>(
  'COMPONENT_SEARCH_SOURCE',
  {
    providedIn: 'root',
    factory: () => ({
      search(query: string): DesignComponentItem[] {
        const term = query.trim().toLowerCase();
        if (!term) return DEFAULT_CATALOG;
        return DEFAULT_CATALOG.filter(
          (item) =>
            item.name.toLowerCase().includes(term) || item.category.toLowerCase().includes(term),
        );
      },
    }),
  },
);
