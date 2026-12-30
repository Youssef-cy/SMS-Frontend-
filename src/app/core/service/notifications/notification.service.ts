import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { TranslationService } from '../../../shared/i18n/translation.service';
import { NotificationRequest } from '../../model/Request/notification-request.model';
import {
  NotificationResponse,
  PaginatedNotificationResponse,
  PaginatedNotifications,
} from '../../model/Response/notification-response.model';
import { NotificationApiService } from './notification-api.service';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly notificationApi = inject(NotificationApiService);
  private readonly translationService = inject(TranslationService);

  getNotifications(page = 0, size = 100): Observable<PaginatedNotifications> {
    return this.notificationApi.getNotifications(page, size).pipe(
      map((response) => this.normalizePaginatedResponse(response, page, size)),
      catchError(() =>
        throwError(() => new Error(this.translationService.translate('notification.error.load'))),
      ),
    );
  }

  createNotification(input: {
    title: string;
    body: string;
    priority: string;
    type: string;
  }): Observable<NotificationResponse> {
    const request: NotificationRequest = {
      title: input.title.trim(),
      body: input.body.trim(),
      priority: input.priority,
      type: input.type.trim(),
      sentDate: new Date().toISOString().split('T')[0],
    };

    return this.notificationApi.addNotification(request).pipe(
      catchError(() =>
        throwError(() => new Error(this.translationService.translate('notification.error.create'))),
      ),
    );
  }

  filterNotifications(
    items: readonly NotificationResponse[],
    search: string,
    selectedPriority: string,
  ): NotificationResponse[] {
    const keyword = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesPriority =
        selectedPriority === 'ALL' ||
        item.priority.toLowerCase() === selectedPriority.toLowerCase();

      const matchesSearch =
        keyword.length === 0 ||
        item.title.toLowerCase().includes(keyword) ||
        item.message.toLowerCase().includes(keyword) ||
        item.priority.toLowerCase().includes(keyword) ||
        item.type.toLowerCase().includes(keyword);

      return matchesPriority && matchesSearch;
    });
  }

  private normalizePaginatedResponse(
    response: PaginatedNotificationResponse | NotificationResponse[],
    page: number,
    size: number,
  ): PaginatedNotifications {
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
