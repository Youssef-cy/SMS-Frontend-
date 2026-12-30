import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { TranslationService } from '../../../shared/i18n/translation.service';
import { ExamRequest } from '../../model/Request/exam-request.model';
import {
  ExamGroup,
  ExamResponse,
  PaginatedExamResponse,
  PaginatedExams,
} from '../../model/Response/exam-response.model';
import { ExamApiService } from './exam-api.service';

const GRADE_NAME_TO_ID: Record<string, number> = {
  'Grade 10': 1,
  'Grade 11': 2,
  'Grade 12': 3,
};

@Injectable({
  providedIn: 'root',
})
export class ExamService {
  private readonly examApi = inject(ExamApiService);
  private readonly translationService = inject(TranslationService);

  getExams(page = 0, size = 10): Observable<PaginatedExams> {
    return this.examApi.getExams(page, size).pipe(
      map((response) => this.normalizePaginatedResponse(response, page, size)),
      catchError(() =>
        throwError(() => new Error(this.translationService.translate('exam.error.load'))),
      ),
    );
  }

  createExam(request: ExamRequest): Observable<ExamResponse> {
    return this.examApi.createExam(request).pipe(
      catchError(() =>
        throwError(() => new Error(this.translationService.translate('exam.error.create'))),
      ),
    );
  }

  updateExam(id: number, request: ExamRequest): Observable<ExamResponse> {
    return this.examApi.updateExam(id, request).pipe(
      catchError(() =>
        throwError(() => new Error(this.translationService.translate('exam.error.update'))),
      ),
    );
  }

  deleteExam(id: number): Observable<void> {
    return this.examApi.deleteExam(id).pipe(
      catchError(() =>
        throwError(() => new Error(this.translationService.translate('exam.error.delete'))),
      ),
    );
  }

  groupByGrade(exams: readonly ExamResponse[]): ExamGroup[] {
    const groups = new Map<string, ExamResponse[]>();

    for (const exam of exams) {
      const existing = groups.get(exam.gradeName);
      if (existing) {
        existing.push(exam);
      } else {
        groups.set(exam.gradeName, [exam]);
      }
    }

    return Array.from(groups.entries()).map(([gradeName, gradeExams]) => ({
      gradeName,
      exams: gradeExams,
    }));
  }

  createInitialFormValue(exam?: ExamResponse | null): ExamRequest {
    if (exam) {
      return {
        courseName: exam.courseName ?? '',
        duration: exam.duration ?? 0,
        gradeId: GRADE_NAME_TO_ID[(exam.gradeName ?? '').trim()] ?? 0,
        committeeName: exam.committeeName ?? '',
        examDate: exam.examDate ? exam.examDate.substring(0, 10) : '',
        examTime: exam.examTime ? exam.examTime.substring(0, 5) : '',
        status: exam.status ?? 'Scheduled',
        examType: exam.examType ?? '',
      };
    }

    return {
      courseName: '',
      duration: 0,
      gradeId: 0,
      committeeName: '',
      examDate: '',
      examTime: '',
      status: 'Scheduled',
      examType: '',
    };
  }

  private normalizePaginatedResponse(
    response: PaginatedExamResponse | ExamResponse[],
    page: number,
    size: number,
  ): PaginatedExams {
    if (Array.isArray(response)) {
      const totalItems = response.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / size));
      const safePage = Math.min(Math.max(0, page), totalPages - 1);
      const startIndex = safePage * size;

      return {
        items: response.slice(startIndex, startIndex + size),
        page: safePage,
        size,
        totalItems,
        totalPages,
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
