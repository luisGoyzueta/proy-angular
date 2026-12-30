import { Component, inject, model } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-theme-modal',
  standalone: true,
  templateUrl: './theme-modal.html',
  styleUrl: './theme-modal.scss',
})
export class ThemeModal {
  readonly isOpen = model<boolean>(false);
  readonly themeService = inject(ThemeService);

  readonly accents = ['#0284c7', '#7c3aed', '#16a34a', '#ea580c'];
}
