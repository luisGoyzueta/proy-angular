import { Component, TemplateRef, input, viewChild } from '@angular/core';

@Component({
  selector: 'app-wizard-step',
  standalone: true,
  imports: [],
  templateUrl: './wizard-step.html',
  styleUrl: './wizard-step.scss',
})
export class WizardStep {
  readonly title = input.required<string>();
  readonly canProceed = input<boolean>(true);

  readonly stepTemplate = viewChild.required<TemplateRef<unknown>>('stepTemplate');
}
