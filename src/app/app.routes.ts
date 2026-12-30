import { Routes } from '@angular/router';
import { Login } from './feature/login/login';
import { ExamSchedule } from './feature/exam-schedule/exam-schedule';
import { Notifications } from './feature/notifications/notifications';
import { authGuard } from './core/service/auth/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'exam',
    component: ExamSchedule,
    canActivate: [authGuard],
  },
  {
    path: 'notification',
    component: Notifications,
    canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
