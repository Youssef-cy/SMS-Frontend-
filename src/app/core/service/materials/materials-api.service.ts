import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  MaterialResponse,
  PaginatedMaterialResponse,
} from '../../model/Response/material-response.model';

@Injectable({
  providedIn: 'root',
})
export class MaterialsApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl.replace(/\/+$/, '')}/Materials`;

  getMaterials(
    page: number,
    size: number,
  ): Observable<PaginatedMaterialResponse | MaterialResponse[]> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedMaterialResponse | MaterialResponse[]>(this.baseUrl, { params });
  }
}
