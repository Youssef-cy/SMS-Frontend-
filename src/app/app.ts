import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule],
  template: `
    <nav class="tabs">
      <a routerLink="/grade-10" routerLinkActive="active">Grade 10</a>
      <a routerLink="/grade-11" routerLinkActive="active">Grade 11</a>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`
    :host { display: block; background: #f4f1f2; min-height: 100vh; padding: 24px; }
    .tabs { display: flex; gap: 10px; margin-bottom: 20px; }
    .tabs a {
      padding: 10px 20px;
      background: #fff;
      border-radius: 10px;
      text-decoration: none;
      color: #555;
      font-weight: 600;
      font-size: 14px;
    }
    .tabs a.active { background: #8b1e2d; color: #fff; }
  `]
})
export class AppComponent {}
