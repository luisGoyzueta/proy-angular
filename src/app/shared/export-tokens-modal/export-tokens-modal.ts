import { Component, computed, input, model, signal } from '@angular/core';
import { CopyDirective } from '../../core/services/copy.directive';

export interface TokenItem {
  name: string;
  value: string;
}

export type ExportFormat = 'css' | 'json';

@Component({
  selector: 'app-export-tokens-modal',
  standalone: true,
  imports: [CopyDirective],
  templateUrl: './export-tokens-modal.html',
  styleUrl: './export-tokens-modal.scss',
})
export class ExportTokensModal {
  readonly isOpen = model<boolean>(false);
  readonly tokens = input.required<TokenItem[]>();

  readonly format = signal<ExportFormat>('css');

  readonly formattedCode = computed<string>(() => {
    const list = this.tokens();

    if (this.format() === 'css') {
      const lines = list.map((t) => `  --${t.name}: ${t.value};`).join('\n');
      return `:root {\n${lines}\n}`;
    }

    const obj = Object.fromEntries(list.map((t) => [t.name, t.value]));
    return JSON.stringify(obj, null, 2);
  });
}
