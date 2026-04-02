import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  constructor(private eleRef: ElementRef) {
    console.log('Highlight directive initialized');
    //this.eleRef.nativeElement.style.color = 'red';
  }

  @HostListener('mouseenter')
  onHover() {
    this.eleRef.nativeElement.style.color = 'red';
  }
  @HostListener('mouseleave')
  onLeave() {
    this.eleRef.nativeElement.style.color = 'black';
  }
}
