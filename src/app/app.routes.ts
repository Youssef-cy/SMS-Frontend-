import { Routes } from '@angular/router';
import { ExamSchedule } from './feature/exam-schedule/exam-schedule';
import { Login } from './feature/login/login';
import { MaterialsComponent } from './feature/materials/materials';
import { Notifications } from './feature/notifications/notifications';
import { Student } from './feature/students/student';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'exam',
    component: ExamSchedule,
  },
  {
    path: 'student',
    component: Student,
  },
  {
    path: 'materials',
    component: MaterialsComponent,
    data: { grade: 'ALL' },
  },
  {
    path: 'grade-10',
    component: MaterialsComponent,
    data: { grade: 'Grade 10' },
  },
  {
    path: 'grade-11',
    component: MaterialsComponent,
    data: { grade: 'Grade 11' },
  },
  {
    path: 'notification',
    component: Notifications,
  },
  {
    path: 'notifications',
    redirectTo: 'notification',
    pathMatch: 'full',
  },
];
