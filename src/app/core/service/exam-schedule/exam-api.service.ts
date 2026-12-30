import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ExamRequest } from '../../model/Request/exam-request.model';
import { ExamResponse, PaginatedExamResponse } from '../../model/Response/exam-response.model';

@Injectable({
  providedIn: 'root',
})
export class ExamApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/API/Exam`;

  getExams(page: number, size: number): Observable<PaginatedExamResponse | ExamResponse[]> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedExamResponse | ExamResponse[]>(this.baseUrl, { params });
  }

  createExam(request: ExamRequest): Observable<ExamResponse> {
    return this.http.post<ExamResponse>(this.baseUrl, request);
  }

  updateExam(id: number, request: ExamRequest): Observable<ExamResponse> {
    return this.http.put<ExamResponse>(`${this.baseUrl}/${id}`, request);
  }

  deleteExam(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
