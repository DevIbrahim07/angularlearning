import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-example-for-services',
  imports: [],
  templateUrl: './example-for-services.html',
  styleUrl: './example-for-services.css',
})
export class ExampleForServices {
  userSrv = inject(UserService);

  constructor() {
    debugger;
    const result = this.userSrv.getAdditionOfTwoNumbers(5, 10);
  }
}
