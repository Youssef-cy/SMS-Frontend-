import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  PaginatedStudentResponse,
  StudentResponse,
} from '../../model/Response/student-response.model';

@Injectable({
  providedIn: 'root',
})
export class StudentApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}Student`;

  getStudents(
    page: number,
    size: number,
  ): Observable<PaginatedStudentResponse | StudentResponse[]> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedStudentResponse | StudentResponse[]>(this.baseUrl, { params });
  }
}
