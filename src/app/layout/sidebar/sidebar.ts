
import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import {
  LucideLayoutDashboard,
  LucideUsers,
  LucideGraduationCap,
  LucideStar,
  LucideSchool,
  LucideBookOpen,
  LucideClipboardList,
  LucideCalendarDays,
  LucideClipboardCheck,
  LucideChartNoAxesColumn,
  LucideList,
  LucideLogOut
} from '@lucide/angular';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideLayoutDashboard,
    LucideUsers,
    LucideGraduationCap,
    LucideStar,
    LucideSchool,
    LucideBookOpen,
    LucideClipboardList,
    LucideCalendarDays,
    LucideClipboardCheck,
    LucideChartNoAxesColumn,
    LucideList,
    LucideLogOut
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  @Input() collapsed = false;
}
