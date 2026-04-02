import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { UserService } from '../../services/user-service';
import { Alert } from '../../reusableComponent/alert/alert';
import { Highlight } from '../../directives/highlight';

@Component({
  selector: 'app-user',
  imports: [ReactiveFormsModule, AsyncPipe, Alert, Highlight],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  userForm: FormGroup = new FormGroup({
    userId: new FormControl(0),
    emailId: new FormControl(''),
    password: new FormControl(''),
    fullName: new FormControl(''),
    mobileNo: new FormControl(''),
  });

  http = inject(HttpClient);

  userList$: Observable<any[]>;
  ser = inject(UserService);

  // get api call
  constructor() {
    const resultOfAdd = this.ser.getAdditionOfTwoNumbers(22, 33);
    const version = this.ser.myAppVersionName;

    console.log(version);
    this.userList$ = this.http.get<any[]>(
      'https://api.freeprojectapi.com/api/GoalTracker/getAllUsers',
    );
  }

  //  on clear form
  onClear() {
    this.userForm.reset();
  }

  //edit api call

  onEdit(data: any) {
    this.userForm = new FormGroup({
      userId: new FormControl(data.userId),
      emailId: new FormControl(data.emailId),
      password: new FormControl(data.password),
      fullName: new FormControl(data.fullName),
      mobileNo: new FormControl(data.mobileNo),
    });
  }

  //post api call
  onSaveUser() {
    //debugger;
    const formValue = this.userForm.value;
    this.http.post('https://api.freeprojectapi.com/api/GoalTracker/register', formValue).subscribe({
      next: (response: any) => {
        alert('User registered successfully');
      },
      error: (error: any) => {
        alert('Error registering user: ' + error.message);
      },
    });
  }
}
