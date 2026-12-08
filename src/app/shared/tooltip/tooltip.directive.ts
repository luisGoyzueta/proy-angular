import {
  ComponentRef,
  DOCUMENT,
  Directive,
  ElementRef,
  HostListener,
  OnDestroy,
  Renderer2,
  ViewContainerRef,
  inject,
  input,
} from '@angular/core';
import { Tooltip } from './tooltip';

@Directive({
  selector: '[appTooltip]',
  standalone: true,
})
export class TooltipDirective implements OnDestroy {
  readonly appTooltip = input.required<string>();

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly vcr = inject(ViewContainerRef);
  private readonly renderer = inject(Renderer2);
  private readonly document = inject(DOCUMENT);

  private readonly tooltipId = `tooltip-${crypto.randomUUID().slice(0, 8)}`;
  private tooltipRef: ComponentRef<Tooltip> | null = null;

  @HostListener('mouseenter')
  @HostListener('focusin')
  show(): void {
    const content = this.appTooltip().trim();
    if (!content || this.tooltipRef) return;

    const rect = this.host.nativeElement.getBoundingClientRect();

    this.tooltipRef = this.vcr.createComponent(Tooltip);
    this.tooltipRef.setInput('text', content);
    this.tooltipRef.setInput('tooltipId', this.tooltipId);
    this.tooltipRef.setInput('top', rect.top);
    this.tooltipRef.setInput('left', rect.left + rect.width / 2);

    // Mover el nodo al body para evitar recortes por overflow: hidden en padres
    this.document.body.appendChild(this.tooltipRef.location.nativeElement);

    // Vincular semánticamente el elemento anfitrión con el tooltip
    this.renderer.setAttribute(this.host.nativeElement, 'aria-describedby', this.tooltipId);
  }

  @HostListener('mouseleave')
  @HostListener('focusout')
  @HostListener('document:keydown.escape')
  hide(): void {
    if (!this.tooltipRef) return;

    this.tooltipRef.destroy();
    this.tooltipRef = null;
    this.renderer.removeAttribute(this.host.nativeElement, 'aria-describedby');
  }

  ngOnDestroy(): void {
    this.hide();
  }
}
