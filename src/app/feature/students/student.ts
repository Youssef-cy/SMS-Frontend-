import { SlicePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import {
  PaginatedStudents,
  StudentResponse,
} from '../../core/model/Response/student-response.model';
import { StudentService } from '../../core/service/student/student.service';
import { TranslatePipe } from '../../shared/i18n/translate.pipe';
import { TranslationService } from '../../shared/i18n/translation.service';

const PAGE_SIZE = 8;

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [SlicePipe, UpperCasePipe, TranslatePipe],
  templateUrl: './student.html',
  styleUrl: './student.scss',
})
export class Student {
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);
  private readonly translationService = inject(TranslationService);

  readonly searchText = signal('');
  readonly selectedGrade = signal('ALL');
  readonly currentPage = signal(1);

  private readonly studentsResource = rxResource<PaginatedStudents, number>({
    params: () => 0,
    stream: () => this.studentService.getStudents(0, 100),
    defaultValue: {
      items: [],
      page: 0,
      size: 100,
      totalItems: 0,
      totalPages: 1,
    },
  });

  readonly students = computed<readonly StudentResponse[]>(
    () => this.studentsResource.value().items,
  );
  readonly isLoading = computed(() => this.studentsResource.isLoading());

  readonly errorMessage = computed(() => {
    const loadError = this.studentsResource.error();
    if (loadError instanceof Error) {
      return loadError.message;
    }
    return loadError ? this.translationService.translate('student.error.load') : null;
  });

  readonly grades = computed(() => this.studentService.extractGrades(this.students()));

  readonly filteredStudents = computed(() =>
    this.studentService.filterStudents(this.students(), this.searchText(), this.selectedGrade()),
  );

  readonly totalPages = computed(() => Math.ceil(this.filteredStudents().length / PAGE_SIZE));

  readonly paginatedStudents = computed(() => {
    const start = (this.currentPage() - 1) * PAGE_SIZE;
    return this.filteredStudents().slice(start, start + PAGE_SIZE);
  });

  readonly pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchText.set(target?.value ?? '');
    this.currentPage.set(1);
  }

  onGradeChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    this.selectedGrade.set(target?.value ?? 'ALL');
    this.currentPage.set(1);
  }

  openProfile(id: number): void {
    void this.router.navigate(['/studentProfile', id]);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  nextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }

  previousPage(): void {
    this.goToPage(this.currentPage() - 1);
  }
}
