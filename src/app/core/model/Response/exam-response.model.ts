export type ExamStatus = 'Scheduled' | 'Pending' | 'Draft';
export type ExamType = 'FINAL' | 'MIDTERM' | 'MONTHLY';

export interface ExamResponse {
  id: number;
  courseName: string;
  duration: number;
  gradeName: string;
  committeeName: string;
  examDate: string;
  examTime: string;
  status: ExamStatus;
  examType: string;
}

export interface PaginatedExamResponse {
  content: ExamResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface ExamGroup {
  gradeName: string;
  exams: ExamResponse[];
}

export interface PaginatedExams {
  items: ExamResponse[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}

export interface SelectOption<T> {
  value: T;
  labelKey: string;
}

export const EXAM_SUBJECT_OPTIONS: readonly SelectOption<string>[] = [
  { value: 'Mathematics', labelKey: 'exam.subject.Mathematics' },
  { value: 'Physics', labelKey: 'exam.subject.Physics' },
  { value: 'Chemistry', labelKey: 'exam.subject.Chemistry' },
  { value: 'Biology', labelKey: 'exam.subject.Biology' },
  { value: 'Arabic', labelKey: 'exam.subject.Arabic' },
  { value: 'English', labelKey: 'exam.subject.English' },
];

export const EXAM_TYPE_OPTIONS: readonly SelectOption<ExamType>[] = [
  { value: 'FINAL', labelKey: 'exam.type.FINAL' },
  { value: 'MIDTERM', labelKey: 'exam.type.MIDTERM' },
  { value: 'MONTHLY', labelKey: 'exam.type.MONTHLY' },
];

export const EXAM_GRADE_OPTIONS: readonly SelectOption<number>[] = [
  { value: 1, labelKey: 'exam.grade.1' },
  { value: 2, labelKey: 'exam.grade.2' },
  { value: 3, labelKey: 'exam.grade.3' },
];

export const EXAM_STATUS_OPTIONS: readonly SelectOption<ExamStatus>[] = [
  { value: 'Scheduled', labelKey: 'exam.status.Scheduled' },
  { value: 'Pending', labelKey: 'exam.status.Pending' },
];
