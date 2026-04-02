import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-attribute',
  imports: [NgClass, NgStyle],
  templateUrl: './attribute.html',
  styleUrl: './attribute.css',
})
export class Attribute {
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
  textColor = 'red';

  myCss = {
    'background-color': 'yellow',
    color: 'green',
    'font-size': '20px',
    width: '100%',
  };
}
