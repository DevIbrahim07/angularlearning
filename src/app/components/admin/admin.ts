import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit, AfterViewInit, OnDestroy {
  constructor() {
    console.log('constructor of admin page is executed');
  }

  ngOnInit(): void {
    console.log('ngOnInit executed');
  }

  ngAfterViewInit(): void {
    console.log('ngAfterViewInit executed when the view is initialized');
  }
  ngOnDestroy(): void {
    console.log('ngOnDestroy executed when the component is destroyed');
  }
}
