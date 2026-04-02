import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {
  selectedCast: string = '';

  isStudentActive = signal<boolean>(true);

  changeStatus(value: boolean) {
    this.isStudentActive.set(value);
  }

  cityList = ['newyark', 'delh', 'lahore'];

  studentList = [
    {
      name: 'john',
      city: 'as',
      status: true,
    },
    {
      name: 'john smith',
      city: 'assd',
      status: false,
    },
    {
      name: 'john doe',
      city: 'as',
      status: true,
    },
    {
      name: 'john doe smith',
      city: 'as',
      status: false,
    },
  ];
}
