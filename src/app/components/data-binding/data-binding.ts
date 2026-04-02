import {
  DatePipe,
  JsonPipe,
  LowerCasePipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NaPipe } from '../../pipes/na-pipe';

@Component({
  selector: 'app-data-binding',
  imports: [
    FormsModule,
    UpperCasePipe,
    JsonPipe,
    DatePipe,
    SlicePipe,
    LowerCasePipe,
    TitleCasePipe,
    NaPipe,
  ],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  courseName: string = 'angular course name';
  rollNumber: number = 123;
  isStudent: boolean = true;
  currDate: Date = new Date();
  minLength = 5;
  className = 'secondary';

  std: any = {
    name: 'sachin',
    age: 23,
    course: '',
    contact: {
      email: 'c@gmail.com',
      phone: 1234567890,
    },
  };

  rollNoList: number[] = [1, 2, 3, 4, 5, 12, 23, 34];

  constructor() {
    console.log(this.courseName);

    this.courseName = ' Angular 21 version ';
    console.log(this.courseName);

    setTimeout(() => {
      this.rollNumber = 4444;
      console.log('updated roll number: ' + this.rollNumber);
    }, 10000);
  }

  alertShowed() {
    alert('Alert show kro on button click');
  }

  onClicked() {
    alert('onclicked event is woirking kr rha r');
  }

  addTwoNumbers(num1: number, num2: number): number {
    return num1 + num2;
  }
}
