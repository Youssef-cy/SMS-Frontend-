export type NotificationPriority = 'Low' | 'Medium' | 'High';

export interface NotificationRequest {
  title: string;
  body: string;
  priority: string;
  type: string;
  sentDate: string;
}

export const NOTIFICATION_PRIORITIES: readonly NotificationPriority[] = ['High', 'Medium', 'Low'];

export const NOTIFICATION_RECEIVERS: readonly string[] = [
  'STUDENTS',
  'ADMINS',
  'TEACHERS',
  'ENGINEERING',
];
