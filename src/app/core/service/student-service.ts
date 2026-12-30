
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { StudentInterface } from '../model/student-interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}Student`;

  getStudents(): Observable<StudentInterface[]> {
    return this.http.get<StudentInterface[]>(this.apiUrl);
  }

}
