import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appActiveCategory]'
})
export class ActiveCategoryDirective {

  constructor(private el: ElementRef, private renderer: Renderer2) { 
    console.log('ActiveCategoryDirective создана');
  }

  @HostListener('mouseenter')
  onMouseEnter(){
    this.renderer.setStyle(this.el.nativeElement, "cursor", "pointer");
  }

}
