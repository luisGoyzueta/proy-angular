import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tooltip',
  standalone: true,
  imports: [],
  templateUrl: './tooltip.html',
  styleUrl: './tooltip.scss',
})
export class Tooltip {
  readonly text = input.required<string>();
  readonly tooltipId = input.required<string>();
  readonly top = input.required<number>();
  readonly left = input.required<number>();
}
