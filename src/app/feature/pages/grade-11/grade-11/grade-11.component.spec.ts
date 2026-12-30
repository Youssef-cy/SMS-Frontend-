import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Grade11Component } from './grade-11.component';

describe('Grade11Component', () => {
  let component: Grade11Component;
  let fixture: ComponentFixture<Grade11Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Grade11Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Grade11Component);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
