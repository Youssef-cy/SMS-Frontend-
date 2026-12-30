import { Location, SlicePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { rxResource, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import {
  NotificationResponse,
  PaginatedNotifications,
} from '../../core/model/Response/notification-response.model';
import { NotificationService } from '../../core/service/notifications/notification.service';
import { TranslatePipe } from '../../shared/i18n/translate.pipe';
import { TranslationService } from '../../shared/i18n/translation.service';
import { CreateNotificationsComponent } from './add-notification/add-notification';

const PAGE_SIZE = 8;

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [SlicePipe, UpperCasePipe, TranslatePipe],
  templateUrl: './notifications.html',
  styleUrl: './notifications.scss',
})
export class Notifications {
  private readonly notificationService = inject(NotificationService);
  private readonly dialog = inject(MatDialog);
  private readonly location = inject(Location);
  private readonly translationService = inject(TranslationService);
  private readonly destroyRef = inject(DestroyRef);

  readonly priorityFilters = [
    { value: 'ALL', labelKey: 'notification.filter.all' },
    { value: 'High', labelKey: 'notification.priority.High' },
    { value: 'Medium', labelKey: 'notification.priority.Medium' },
    { value: 'Low', labelKey: 'notification.priority.Low' },
  ] as const;

  readonly searchText = signal('');
  readonly selectedPriority = signal('ALL');
  readonly currentPage = signal(1);

  private readonly notificationsResource = rxResource<PaginatedNotifications, number>({
    params: () => 0,
    stream: () => this.notificationService.getNotifications(0, 100),
    defaultValue: {
      items: [],
      page: 0,
      size: 100,
      totalItems: 0,
      totalPages: 1,
    },
  });

  readonly notifications = computed<readonly NotificationResponse[]>(
    () => this.notificationsResource.value().items,
  );
  readonly isLoading = computed(() => this.notificationsResource.isLoading());

  readonly errorMessage = computed(() => {
    const loadError = this.notificationsResource.error();
    if (loadError instanceof Error) {
      return loadError.message;
    }
    return loadError ? this.translationService.translate('notification.error.load') : null;
  });

  readonly filteredNotifications = computed(() =>
    this.notificationService.filterNotifications(
      this.notifications(),
      this.searchText(),
      this.selectedPriority(),
    ),
  );

  readonly totalPages = computed(() =>
    Math.ceil(this.filteredNotifications().length / PAGE_SIZE),
  );

  readonly paginatedNotifications = computed(() => {
    const start = (this.currentPage() - 1) * PAGE_SIZE;
    return this.filteredNotifications().slice(start, start + PAGE_SIZE);
  });

  readonly pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );

  goBack(): void {
    this.location.back();
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchText.set(target?.value ?? '');
    this.currentPage.set(1);
  }

  selectPriority(priority: string): void {
    this.selectedPriority.set(priority);
    this.currentPage.set(1);
  }

  openDialog(): void {
    const dialogRef = this.dialog.open<CreateNotificationsComponent, void, boolean>(
      CreateNotificationsComponent,
      {
        width: '680px',
      },
    );

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((published) => {
        if (published) {
          this.notificationsResource.reload();
        }
      });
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
