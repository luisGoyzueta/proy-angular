import { Component, TemplateRef, input, viewChild } from '@angular/core';

@Component({
  selector: 'app-tab-panel',
  standalone: true,
  template: `
    <ng-template #panelTemplate>
      <ng-content />
    </ng-template>
  `,
})
export class TabPanelComponent {
  readonly id = input.required<string>();
  readonly label = input.required<string>();
  readonly disabled = input<boolean>(false);

  readonly panelTemplate = viewChild.required<TemplateRef<unknown>>('panelTemplate');
}
