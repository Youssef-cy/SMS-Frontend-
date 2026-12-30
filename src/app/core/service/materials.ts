import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Material } from '../model/material.model.model';

@Injectable({ providedIn: 'root' })
export class MaterialsService {

  private apiUrl = "/API/Materials";

  constructor(private http: HttpClient) {}

  getAll(): Observable<Material[]> {
    return this.http.get<Material[]>(this.apiUrl);
  }

  getByGrade(grade: string): Observable<Material[]> {
    return this.http.get<Material[]>(`${this.apiUrl}?grade=${encodeURIComponent(grade)}`);
  }
}
