import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TopStudentinterface } from '../model/top-studenti';

@Injectable({
  providedIn: 'root'
})
export class TopStudentService {

  private apiUrl = 'http://localhost:8081/API/Student';

  constructor(private http: HttpClient) {}

  getTopStudents(): Observable<TopStudentinterface[]> {

    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<TopStudentinterface[]>(
      this.apiUrl,
      { headers }
    );
  }
}