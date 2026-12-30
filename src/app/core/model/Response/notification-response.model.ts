export interface NotificationResponse {
  id: number;
  title: string;
  message: string;
  priority: string;
  type: string;
  sentDate: string;
}

export interface PaginatedNotificationResponse {
  content: NotificationResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface PaginatedNotifications {
  items: NotificationResponse[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}
