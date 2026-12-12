import { Component, inject, model, output, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  startWith,
  switchMap,
} from 'rxjs';
import { SearchResult, SearchService } from '../../core/services/search.service';

interface SearchState {
  loading: boolean;
  items: SearchResult[];
}

@Component({
  selector: 'app-search-modal',
  standalone: true,
  templateUrl: './search-modal.html',
  styleUrl: './search-modal.scss',
})
export class SearchModal {
  readonly isOpen = model<boolean>(false);
  readonly itemSelected = output<SearchResult>();

  private readonly searchService = inject(SearchService);
  readonly query = signal<string>('');

  private readonly searchState$ = toObservable(this.query).pipe(
    map((value) => value.trim()),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((term) => {
      if (!term) {
        return of<SearchState>({ loading: false, items: [] });
      }
      return this.searchService.search(term).pipe(
        map((items) => ({ loading: false, items })),
        startWith<SearchState>({ loading: true, items: [] }),
        catchError(() => of<SearchState>({ loading: false, items: [] })),
      );
    }),
  );

  readonly searchState = toSignal(this.searchState$, {
    initialValue: { loading: false, items: [] },
  });

  selectItem(item: SearchResult): void {
    this.itemSelected.emit(item);
    this.close();
  }

  close(): void {
    this.isOpen.set(false);
    this.query.set('');
  }
}
