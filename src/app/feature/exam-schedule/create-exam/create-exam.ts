import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CancelBtnComponent } from '../../../shared/components/cancel-btn/cancel-btn.component';
import { TranslatePipe } from '../../../shared/i18n/translate.pipe';
import {
  EXAM_GRADE_OPTIONS,
  EXAM_STATUS_OPTIONS,
  EXAM_SUBJECT_OPTIONS,
  EXAM_TYPE_OPTIONS,
  ExamResponse,
  ExamStatus,
} from '../../../core/model/Response/exam-response.model';
import { ExamService } from '../../../core/service/exam-schedule/exam.service';

@Component({
  selector: 'app-create-exam',
  standalone: true,
  imports: [ReactiveFormsModule, CancelBtnComponent, TranslatePipe],
  templateUrl: './create-exam.html',
  styleUrl: './create-exam.css',
})
export class CreateExamComponent {
  private readonly examService = inject(ExamService);
  private readonly dialogData = inject<ExamResponse | null>(MAT_DIALOG_DATA, { optional: true });
  private readonly dialogRef = inject<MatDialogRef<CreateExamComponent, boolean> | null>(
    MatDialogRef,
    { optional: true },
  );
  private readonly destroyRef = inject(DestroyRef);

  readonly subjectOptions = EXAM_SUBJECT_OPTIONS;
  readonly typeOptions = EXAM_TYPE_OPTIONS;
  readonly gradeOptions = EXAM_GRADE_OPTIONS;
  readonly statusOptions = EXAM_STATUS_OPTIONS;

  readonly isEditMode = computed(() => this.dialogData !== null);
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly examForm = this.buildForm();

  close(): void {
    this.dialogRef?.close(false);
  }

  submit(): void {
    if (this.examForm.invalid) {
      this.examForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    const formValue = this.examForm.getRawValue();
    const request$ =
      this.dialogData !== null
        ? this.examService.updateExam(this.dialogData.id, formValue)
        : this.examService.createExam(formValue);

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        if (this.dialogData === null) {
          this.examForm.reset(this.examService.createInitialFormValue());
        }
        this.dialogRef?.close(true);
      },
      error: (err: Error) => {
        this.isSubmitting.set(false);
        this.errorMessage.set(err.message);
      },
    });
  }

  private buildForm() {
    const initial = this.examService.createInitialFormValue(this.dialogData);

    return new FormGroup({
      courseName: new FormControl<string>(initial.courseName, {
        nonNullable: true,
        validators: [Validators.required],
      }),
      examType: new FormControl<string>(initial.examType, {
        nonNullable: true,
        validators: [Validators.required],
      }),
      gradeId: new FormControl<number>(initial.gradeId, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(1)],
      }),
      examDate: new FormControl<string>(initial.examDate, {
        nonNullable: true,
        validators: [Validators.required],
      }),
      examTime: new FormControl<string>(initial.examTime, {
        nonNullable: true,
        validators: [Validators.required],
      }),
      duration: new FormControl<number>(initial.duration, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(1)],
      }),
      committeeName: new FormControl<string>(initial.committeeName, {
        nonNullable: true,
        validators: [Validators.required],
      }),
      status: new FormControl<ExamStatus>(initial.status, {
        nonNullable: true,
        validators: [Validators.required],
      }),
    });
  }
}
