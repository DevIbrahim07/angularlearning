import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Login } from './components/login/login';
import { Header } from './components/header/header';
import { Signup } from './components/signup/signup';
import { ProfileComponent } from './components/profile/profile';
import { Admin } from './components/admin/admin';
import { User } from './components/user/user';
import { DataBinding } from './components/data-binding/data-binding';
import { Signal } from './components/signal/signal';
import { ControlFlow } from './components/control-flow/control-flow';
import { Attribute } from './components/attribute/attribute';
import { ExampleForServices } from './components/example-for-services/example-for-services';

@Component({
  selector: 'app-root',
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    Login,
    Header,
    Signup,
    ProfileComponent,
    Admin,
    User,
    DataBinding,
    Signal,
    ControlFlow,
    Attribute,
    ExampleForServices,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('intro');
  name = 'Angular';
  perfect = 43;
  x = 3;
  y = 5;
  user1 = 'peter';
  user2 = 'smith';
}
