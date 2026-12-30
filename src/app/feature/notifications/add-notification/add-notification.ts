import { Component, DestroyRef, inject, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import {
  NOTIFICATION_PRIORITIES,
  NOTIFICATION_RECEIVERS,
} from '../../../core/model/Request/notification-request.model';
import { NotificationService } from '../../../core/service/notifications/notification.service';
import { CancelBtnComponent } from '../../../shared/components/cancel-btn/cancel-btn.component';
import { TranslatePipe } from '../../../shared/i18n/translate.pipe';

@Component({
  selector: 'app-create-notifications',
  standalone: true,
  imports: [ReactiveFormsModule, CancelBtnComponent, TranslatePipe],
  templateUrl: './add-notification.html',
  styleUrl: './add-notification.scss',
})
export class CreateNotificationsComponent {
  private readonly notificationService = inject(NotificationService);
  private readonly dialogRef = inject<MatDialogRef<CreateNotificationsComponent, boolean> | null>(
    MatDialogRef,
    { optional: true },
  );
  private readonly destroyRef = inject(DestroyRef);

  readonly published = output<void>();
  readonly cancelled = output<void>();

  readonly priorities = NOTIFICATION_PRIORITIES;
  readonly receivers = NOTIFICATION_RECEIVERS;

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = new FormGroup({
    announcementType: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    title: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    priority: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    receiver: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    notes: new FormControl<string>('', {
      nonNullable: true,
    }),
  });

  onCancel(): void {
    this.cancelled.emit();
    this.dialogRef?.close(false);
  }

  onPublish(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    const raw = this.form.getRawValue();

    this.notificationService
      .createNotification({
        title: raw.title,
        body: raw.notes,
        priority: raw.priority,
        type: raw.announcementType,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.published.emit();
          this.dialogRef?.close(true);
        },
        error: (err: Error) => {
          this.isSubmitting.set(false);
          this.errorMessage.set(err.message);
        },
      });
  }
}
