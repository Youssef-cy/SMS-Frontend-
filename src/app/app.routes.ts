import { Routes } from '@angular/router';
import { Grade10Component } from './feature/pages/grade-10/grade-10/grade-10.component';
import { Grade11Component } from './feature/pages/grade-11/grade-11/grade-11.component';

export const routes: Routes = [
  { path: '', redirectTo: 'grade-10', pathMatch: 'full' },
  { path: 'grade-10', component: Grade10Component },
  { path: 'grade-11', component: Grade11Component }
];
