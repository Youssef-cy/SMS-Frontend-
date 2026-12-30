import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ExamService } from '../../core/service/exam-schedule/exam.service';
import { ExamSchedule } from './exam-schedule';

describe('ExamSchedule', () => {
  let component: ExamSchedule;
  let fixture: ComponentFixture<ExamSchedule>;

  beforeEach(async () => {
    const examServiceMock = {
      getExams: () =>
        of({
          items: [],
          page: 0,
          size: 10,
          totalItems: 0,
          totalPages: 1,
        }),
      groupByGrade: () => [],
      deleteExam: () => of(void 0),
    };

    await TestBed.configureTestingModule({
      imports: [ExamSchedule],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ExamService, useValue: examServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ExamSchedule);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
