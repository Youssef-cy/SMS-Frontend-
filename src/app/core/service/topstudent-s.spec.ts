import { TestBed } from '@angular/core/testing';
import { TopStudentService } from './topstudent-s';

describe('TopstudentS', () => {
  let service: TopStudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TopStudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
