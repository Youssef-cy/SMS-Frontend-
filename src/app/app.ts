import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from './feature/Student/student/student';
import { Sidebar } from './layout/sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Student, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
  sidebarCollapsed = signal(false);
}
