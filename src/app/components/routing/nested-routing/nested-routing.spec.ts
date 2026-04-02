import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NestedRouting } from './nested-routing';

describe('NestedRouting', () => {
  let component: NestedRouting;
  let fixture: ComponentFixture<NestedRouting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NestedRouting],
    }).compileComponents();

    fixture = TestBed.createComponent(NestedRouting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
