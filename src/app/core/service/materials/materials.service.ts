import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { TranslationService } from '../../../shared/i18n/translation.service';
import {
  MaterialResponse,
  PaginatedMaterialResponse,
  PaginatedMaterials,
} from '../../model/Response/material-response.model';
import { MaterialsApiService } from './materials-api.service';

@Injectable({
  providedIn: 'root',
})
export class MaterialsService {
  private readonly materialsApi = inject(MaterialsApiService);
  private readonly translationService = inject(TranslationService);

  getMaterials(page = 0, size = 100): Observable<PaginatedMaterials> {
    return this.materialsApi.getMaterials(page, size).pipe(
      map((response) => this.normalizePaginatedResponse(response, page, size)),
      catchError(() =>
        throwError(() => new Error(this.translationService.translate('materials.error.load'))),
      ),
    );
  }

  filterMaterials(
    materials: readonly MaterialResponse[],
    search: string,
    selectedGrade: string,
    selectedType: string,
  ): MaterialResponse[] {
    const normalizedSearch = search.trim().toLowerCase();
    const normalizedGrade = selectedGrade.trim().toLowerCase();
    const normalizedType = selectedType.trim().toLowerCase();

    return materials.filter((item) => {
      const gradeName = (item.gradeName ?? '').trim().toLowerCase();
      const materialType = (item.materialType ?? '').trim().toLowerCase();
      const courseName = (item.courseName ?? '').toLowerCase();
      const teacherName = (item.teacherName ?? '').toLowerCase();
      const materialLink = (item.materials ?? '').toLowerCase();

      const matchesGrade = selectedGrade === 'ALL' || gradeName === normalizedGrade;
      const matchesType = selectedType === 'ALL' || materialType === normalizedType;
      const matchesSearch =
        normalizedSearch.length === 0 ||
        courseName.includes(normalizedSearch) ||
        teacherName.includes(normalizedSearch) ||
        materialLink.includes(normalizedSearch) ||
        materialType.includes(normalizedSearch) ||
        gradeName.includes(normalizedSearch);

      return matchesGrade && matchesType && matchesSearch;
    });
  }

  private normalizePaginatedResponse(
    response: PaginatedMaterialResponse | MaterialResponse[],
    page: number,
    size: number,
  ): PaginatedMaterials {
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
