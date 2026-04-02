import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExampleForServices } from './example-for-services';

describe('ExampleForServices', () => {
  let component: ExampleForServices;
  let fixture: ComponentFixture<ExampleForServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExampleForServices],
    }).compileComponents();

    fixture = TestBed.createComponent(ExampleForServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
