import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { NotificationRequest } from '../../model/Request/notification-request.model';
import {
  NotificationResponse,
  PaginatedNotificationResponse,
} from '../../model/Response/notification-response.model';

@Injectable({
  providedIn: 'root',
})
export class NotificationApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/API/Notification`;

  getNotifications(
    page: number,
    size: number,
  ): Observable<PaginatedNotificationResponse | NotificationResponse[]> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedNotificationResponse | NotificationResponse[]>(this.baseUrl, {
      params,
    });
  }

  addNotification(request: NotificationRequest): Observable<NotificationResponse> {
    return this.http.post<NotificationResponse>(this.baseUrl, request);
  }
}
