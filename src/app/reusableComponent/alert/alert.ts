import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-alert',
  imports: [],
  templateUrl: './alert.html',
  styleUrl: './alert.css',
})
export class Alert {
  @Input() alertType: string = '';
  @Input() alertMessage: string = '';
  @Input() textStyle: string = '';
}
