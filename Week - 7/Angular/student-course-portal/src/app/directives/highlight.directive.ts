import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  // Configurable highlight color via input binding, defaults to 'yellow'
  @Input() appHighlight = 'yellow';

  private originalBackgroundColor: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  /**
   * @HostListener('mouseenter') binds directly to the host element's mouseenter event.
   * Angular manages event listener attachment and cleanup automatically when element is destroyed,
   * avoiding memory leaks.
   */
  @HostListener('mouseenter') onMouseEnter(): void {
    this.originalBackgroundColor = this.el.nativeElement.style.backgroundColor || '';
    this.highlight(this.appHighlight || 'yellow');
  }

  /**
   * @HostListener('mouseleave') handles restoring the original background color when hover ends.
   */
  @HostListener('mouseleave') onMouseLeave(): void {
    this.highlight(this.originalBackgroundColor);
  }

  private highlight(color: string): void {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.3s ease');
  }
}
