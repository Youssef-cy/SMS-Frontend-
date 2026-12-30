import { SlicePipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { rxResource, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { TranslatePipe } from '../../shared/i18n/translate.pipe';
import { TranslationService } from '../../shared/i18n/translation.service';
import { CreateExamComponent } from './create-exam/create-exam';
import { ExamResponse, PaginatedExams } from '../../core/model/Response/exam-response.model';
import { ExamService } from '../../core/service/exam-schedule/exam.service';

const DEFAULT_PAGE_SIZE = 10;

@Component({
  selector: 'app-exam',
  standalone: true,
  imports: [RouterLink, SlicePipe, TranslatePipe],
  templateUrl: './exam-schedule.html',
  styleUrl: './exam-schedule.scss',
})
export class ExamSchedule {
  private readonly examService = inject(ExamService);
  private readonly dialog = inject(MatDialog);
  private readonly translationService = inject(TranslationService);
  private readonly destroyRef = inject(DestroyRef);

  readonly page = signal(0);
  readonly pageSize = signal(DEFAULT_PAGE_SIZE);
  readonly actionError = signal<string | null>(null);

  private readonly examsResource = rxResource<PaginatedExams, { page: number; size: number }>({
    params: () => ({ page: this.page(), size: this.pageSize() }),
    stream: ({ params }) => this.examService.getExams(params.page, params.size),
    defaultValue: {
      items: [],
      page: 0,
      size: DEFAULT_PAGE_SIZE,
      totalItems: 0,
      totalPages: 1,
    },
  });

  readonly isLoading = computed(() => this.examsResource.isLoading());

  readonly errorMessage = computed(() => {
    const manualError = this.actionError();
    if (manualError) {
      return manualError;
    }

    const loadError = this.examsResource.error();
    if (loadError instanceof Error) {
      return loadError.message;
    }

    return loadError ? this.translationService.translate('exam.error.load') : null;
  });

  readonly groupedExams = computed(() =>
    this.examService.groupByGrade(this.examsResource.value().items),
  );

  readonly totalPages = computed(() => this.examsResource.value().totalPages);
  readonly currentPageDisplay = computed(() => this.page() + 1);
  readonly hasPreviousPage = computed(() => this.page() > 0);
  readonly hasNextPage = computed(() => this.page() + 1 < this.totalPages());

  previousPage(): void {
    if (this.hasPreviousPage()) {
      this.page.update((current) => current - 1);
    }
  }

  nextPage(): void {
    if (this.hasNextPage()) {
      this.page.update((current) => current + 1);
    }
  }

  openDialog(): void {
    const dialogRef = this.dialog.open<CreateExamComponent, ExamResponse | null, boolean>(
      CreateExamComponent,
      {
        width: '400px',
      },
    );

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved) => {
        if (saved) {
          this.reloadExams();
        }
      });
  }

  openEditDialog(exam: ExamResponse): void {
    const dialogRef = this.dialog.open<CreateExamComponent, ExamResponse, boolean>(
      CreateExamComponent,
      {
        width: '400px',
        data: exam,
      },
    );

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved) => {
        if (saved) {
          this.reloadExams();
        }
      });
  }

  deleteExam(id: number): void {
    void Swal.fire({
      title: this.translationService.translate('exam.deleteConfirm.title'),
      text: this.translationService.translate('exam.deleteConfirm.text'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: this.translationService.translate('exam.deleteConfirm.confirm'),
      cancelButtonText: this.translationService.translate('exam.deleteConfirm.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.actionError.set(null);
        this.examService
          .deleteExam(id)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: () => {
              this.reloadExams();
            },
            error: (err: Error) => {
              this.actionError.set(err.message);
            },
          });
      }
    });
  }

  private reloadExams(): void {
    this.actionError.set(null);
    this.examsResource.reload();
  }
}
