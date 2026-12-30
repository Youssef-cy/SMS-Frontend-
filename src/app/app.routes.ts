import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path:"",
        // component:Login
    },
    {
        path:"dashboard",
        // component:Dashboard 
    },
    {
        path:"employee",
        // component:Employees,
        children:[
            {
                path:"profile/:id",
                // component:Profile
            }
        ]
    },
    {
        path:"student",
        // component:Student,
        children:[
            {
                path:"profile/:id",
                // component:Profile
            }
        ]
    },
    {
        path:"top",
        // component:Top,
        children:[
            {
                path:"profile/:id",
                // component:Profile
            }
        ]
    },
    {
        path:"exam",
        // component:Exam
    },
    {
        path:"timetable",
        // component:TimeTable
    },
    {
        path:"report",
        // component:Report
    },
    {
        path:"logs",
        // component:Logs
    },
    {
        path:"materials",
        // component:Materials
    },
    {
        path:"classes",
        // component:classes
    },
    {
        path:"attendance",
        // component:Attendance
    }

];
