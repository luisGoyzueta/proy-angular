import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { COMPONENT_SEARCH_SOURCE, DesignComponentItem } from './catalog-search.port';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule, AutoCompleteModule, ButtonModule],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {
  private readonly searchSource = inject(COMPONENT_SEARCH_SOURCE);

  protected readonly selectedItem = signal<DesignComponentItem | string | null>(null);
  protected readonly suggestions = signal<DesignComponentItem[]>([]);
  protected readonly lastQuery = signal<string | null>(null);

  protected readonly selectedObject = computed<DesignComponentItem | null>(() => {
    const value = this.selectedItem();
    return typeof value === 'object' && value !== null ? value : null;
  });

  protected readonly resultAnnouncement = computed(() => {
    const query = this.lastQuery();
    if (query === null) return '';
    const count = this.suggestions().length;
    if (count === 0) return `Sin coincidencias para ${query}.`;
    console.log('resultAnnouncement', query, count);
    return `${count} ${count === 1 ? 'sugerencia disponible' : 'sugerencias disponibles'}.`;
  });

  onSearch(event: AutoCompleteCompleteEvent): void {
    const results = this.searchSource.search(event.query);
    this.suggestions.set(results);
    this.lastQuery.set(event.query);
  }

  clearSelection(): void {
    this.selectedItem.set(null);
  }
}
