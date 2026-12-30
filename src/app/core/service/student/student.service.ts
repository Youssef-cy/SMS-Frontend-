import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { TranslationService } from '../../../shared/i18n/translation.service';
import {
  PaginatedStudentResponse,
  PaginatedStudents,
  StudentResponse,
} from '../../model/Response/student-response.model';
import { StudentApiService } from './student-api.service';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private readonly studentApi = inject(StudentApiService);
  private readonly translationService = inject(TranslationService);

  getStudents(page = 0, size = 100): Observable<PaginatedStudents> {
    return this.studentApi.getStudents(page, size).pipe(
      map((response) => this.normalizePaginatedResponse(response, page, size)),
      catchError(() =>
        throwError(() => new Error(this.translationService.translate('student.error.load'))),
      ),
    );
  }

  filterStudents(
    students: readonly StudentResponse[],
    search: string,
    selectedGrade: string,
  ): StudentResponse[] {
    const normalizedSearch = search.trim().toLowerCase();

    return students.filter((student) => {
      const matchesGrade = selectedGrade === 'ALL' || student.gradeName === selectedGrade;
      const matchesSearch =
        normalizedSearch.length === 0 ||
        student.firstName.toLowerCase().includes(normalizedSearch) ||
        student.studentId.toString().includes(normalizedSearch);

      return matchesGrade && matchesSearch;
    });
  }

  extractGrades(students: readonly StudentResponse[]): string[] {
    return [...new Set(students.map((student) => student.gradeName))];
  }

  private normalizePaginatedResponse(
    response: PaginatedStudentResponse | StudentResponse[],
    page: number,
    size: number,
  ): PaginatedStudents {
    if (Array.isArray(response)) {
      return {
        items: response,
        page,
        size,
        totalItems: response.length,
        totalPages: Math.max(1, Math.ceil(response.length / size)),
      };
    }

    return {
      items: response.content ?? [],
      page: response.number ?? page,
      size: response.size ?? size,
      totalItems: response.totalElements ?? 0,
      totalPages: Math.max(1, response.totalPages ?? 1),
    };
  }
}
