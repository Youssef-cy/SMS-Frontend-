export interface StudentResponse {
  studentId: number;
  firstName: string;
  className: string;
  gradeName: string;
  absencePercentage: number;
}

export interface PaginatedStudentResponse {
  content: StudentResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface PaginatedStudents {
  items: StudentResponse[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}
