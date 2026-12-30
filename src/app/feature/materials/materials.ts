import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import {
  MATERIAL_GRADE_OPTIONS,
  MATERIAL_TYPE_OPTIONS,
  MaterialResponse,
  PaginatedMaterials,
} from '../../core/model/Response/material-response.model';
import { MaterialsService } from '../../core/service/materials/materials.service';
import { TranslatePipe } from '../../shared/i18n/translate.pipe';
import { TranslationService } from '../../shared/i18n/translation.service';

const PAGE_SIZE = 8;

@Component({
  selector: 'app-materials',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './materials.html',
  styleUrl: './materials.scss',
})
export class MaterialsComponent {
  private readonly materialsService = inject(MaterialsService);
  private readonly route = inject(ActivatedRoute);
  private readonly translationService = inject(TranslationService);

  readonly gradeOptions = MATERIAL_GRADE_OPTIONS;
  readonly typeOptions = MATERIAL_TYPE_OPTIONS;

  readonly selectedGrade = signal<string>(
    (this.route.snapshot.data['grade'] as string | undefined) ?? 'ALL',
  );
  readonly selectedType = signal<string>('ALL');
  readonly searchText = signal<string>('');
  readonly currentPage = signal<number>(1);

  private readonly materialsResource = rxResource<PaginatedMaterials, string>({
    params: () => this.selectedGrade(),
    stream: ({ params }) => this.materialsService.getMaterials(params, 0, 100),
    defaultValue: {
      items: [],
      page: 0,
      size: 100,
      totalItems: 0,
      totalPages: 1,
    },
  });

  readonly materials = computed<readonly MaterialResponse[]>(
    () => this.materialsResource.value().items,
  );
  readonly isLoading = computed(() => this.materialsResource.isLoading());

  readonly errorMessage = computed(() => {
    const loadError = this.materialsResource.error();
    if (loadError instanceof Error) {
      return loadError.message;
    }
    return loadError ? this.translationService.translate('materials.error.load') : null;
  });

  readonly filteredMaterials = computed(() =>
    this.materialsService.filterMaterials(
      this.materials(),
      this.searchText(),
      this.selectedType(),
    ),
  );

  readonly totalPages = computed(() =>
    Math.ceil(this.filteredMaterials().length / PAGE_SIZE),
  );

  readonly paginatedMaterials = computed(() => {
    const start = (this.currentPage() - 1) * PAGE_SIZE;
    return this.filteredMaterials().slice(start, start + PAGE_SIZE);
  });

  readonly pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );

  selectGrade(grade: string): void {
    this.selectedGrade.set(grade);
    this.currentPage.set(1);
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchText.set(target?.value ?? '');
    this.currentPage.set(1);
  }

  onTypeChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    this.selectedType.set(target?.value ?? 'ALL');
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  previousPage(): void {
    this.goToPage(this.currentPage() - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }
}
