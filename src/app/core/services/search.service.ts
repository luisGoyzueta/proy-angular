import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

export interface SearchResult {
  id: string;
  title: string;
  type: 'Componente' | 'Token' | 'Patrón';
}

const MOCK_DATA: SearchResult[] = [
  { id: '1', title: 'Button Primary', type: 'Componente' },
  { id: '2', title: 'Modal Dialog', type: 'Patrón' },
  { id: '3', title: 'Color Surface', type: 'Token' },
  { id: '4', title: 'Spacing Scale', type: 'Token' },
  { id: '5', title: 'Drawer Sheet', type: 'Componente' },
  { id: '6', title: 'Toast Queue', type: 'Patrón' },
];

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  search(term: string): Observable<SearchResult[]> {
    const clean = term.trim().toLowerCase();
    if (!clean) {
      return of([]);
    }

    const filtered = MOCK_DATA.filter(
      (item) => item.title.toLowerCase().includes(clean) || item.type.toLowerCase().includes(clean),
    );

    return of(filtered).pipe(delay(400));
  }
}
