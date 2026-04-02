import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: loginModel = new loginModel();

  router = inject(Router);

  onLogin() {
    if (this.loginObj.email == 'admin@gmail.com' && this.loginObj.password == '12345') {
      localStorage.setItem('loginName', 'admin@gmail.com');
      this.router.navigateByUrl('/user');

      // Handle successful login
      alert('Login successful!');
    } else {
      alert('Invalid email or password. Please try again.');
    }
  }
}

class loginModel {
  email: string;
  password: string;

  constructor() {
    this.email = '';
    this.password = '';
  }
}
