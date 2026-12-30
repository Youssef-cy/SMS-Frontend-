import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateNotificationsComponent } from './add-notification';

describe('AddNotification', () => {
  let component: CreateNotificationsComponent;
  let fixture: ComponentFixture<AddNotification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateNotificationsComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MatDialogRef, useValue: { close: () => {} } },
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateNotificationsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
