import { ExamStatus } from '../Response/exam-response.model';

export interface ExamRequest {
  courseName: string;
  duration: number;
  gradeId: number;
  committeeName: string;
  examDate: string;
  examTime: string;
  status: ExamStatus;
  examType: string;
}
