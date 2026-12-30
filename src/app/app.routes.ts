import { Routes } from '@angular/router';
import { Login } from './feature/login/login';
import { ExamSchedule } from './feature/exam-schedule/exam-schedule';

export const routes: Routes = [

    {
        path:"",
        component:Login
    },
  
    {
        path:"exam",
        component:ExamSchedule
    },
   

];
