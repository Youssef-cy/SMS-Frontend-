import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { filter, Subscription } from 'rxjs';

interface Notification {
  message: string;
  time: string;
  read: boolean;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <h1>Uploaded Materials</h1>

      <div class="actions">
        <div class="notif-wrapper">
          <button
            class="icon-btn"
            aria-label="Notifications"
            title="Notifications"
            (click)="toggleNotifications()"
          >
            <i class="fa-solid fa-bell"></i>
            <span class="badge" *ngIf="unreadCount > 0">{{ unreadCount }}</span>
          </button>

          <div class="notif-dropdown" *ngIf="showNotifications">
            <div class="notif-header">
              <span>Notifications - {{ currentGrade }}</span>
              <button class="mark-read" (click)="markAllRead()">Mark all as read</button>
            </div>

            <ul class="notif-list">
              <li *ngFor="let n of notifications" [class.unread]="!n.read">
                <i class="fa-solid fa-circle-info"></i>
                <div class="notif-text">
                  <p>{{ n.message }}</p>
                  <small>{{ n.time }}</small>
                </div>
              </li>

              <li *ngIf="notifications.length === 0" class="empty">
                No notifications
              </li>
            </ul>
          </div>
        </div>

        <button class="icon-btn" aria-label="Settings" title="Settings">
          <i class="fa-solid fa-gear"></i>
        </button>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: #ece6e8;
      border-radius: 14px;
      padding: 20px 28px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    h1 { font-size: 28px; font-weight: 700; color: #333; margin: 0; }
    .actions { display: flex; align-items: center; gap: 10px; }

    .icon-btn {
      position: relative;
      width: 40px; height: 40px;
      background: #fff; border: none; border-radius: 10px;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
      display: flex; align-items: center; justify-content: center;
      transition: background 0.2s ease;
    }
    .icon-btn i { font-size: 18px; color: #8b1e2d; }
    .icon-btn:hover { background: #f7f2f3; }

    .badge {
      position: absolute; top: -6px; right: -6px;
      background: #e74c3c; color: #fff;
      font-size: 11px; font-weight: 700;
      min-width: 18px; height: 18px;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      padding: 0 4px;
      box-shadow: 0 0 0 2px #ece6e8;
    }

    .notif-wrapper { position: relative; }

    .notif-dropdown {
      position: absolute; top: 50px; right: 0;
      width: 320px; background: #fff;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      overflow: hidden; z-index: 100;
    }

    .notif-header {
      display: flex; justify-content: space-between; align-items: center;
      padding: 12px 16px;
      background: #f7f2f3;
      font-weight: 700; font-size: 14px; color: #333;
      border-bottom: 1px solid #eee;
    }
    .mark-read {
      background: none; border: none;
      color: #8b1e2d; font-size: 12px;
      cursor: pointer; font-weight: 600;
    }
    .mark-read:hover { text-decoration: underline; }

    .notif-list {
      list-style: none; margin: 0; padding: 0;
      max-height: 280px; overflow-y: auto;
    }
    .notif-list li {
      display: flex; gap: 10px;
      padding: 12px 16px;
      border-bottom: 1px solid #f1eef0;
      font-size: 13px; color: #444;
    }
    .notif-list li:last-child { border-bottom: none; }
    .notif-list li.unread { background: #fdf6f7; }
    .notif-list li i { color: #8b1e2d; font-size: 15px; margin-top: 2px; }
    .notif-text p { margin: 0 0 4px; line-height: 1.4; }
    .notif-text small { color: #999; font-size: 11px; }
    .notif-list li.empty { justify-content: center; color: #999; padding: 20px; }
  `]
})
export class HeaderComponent implements OnInit, OnDestroy {
  showNotifications = false;
  currentGrade = 'Grade 10';
  notifications: Notification[] = [];

  // إشعارات لكل Grade
  private notificationsByGrade: Record<string, Notification[]> = {
    'grade-10': [
      { message: 'New material uploaded for Mathematics - Grade 10.', time: '2 min ago', read: false },
      { message: 'Physics materials updated by Zainab.', time: '1 hour ago', read: false },
      { message: 'Chemistry Term 2 file added.', time: 'Yesterday', read: true }
    ],
    'grade-11': [
      { message: 'New Biology material added for Grade 11.', time: '5 min ago', read: false },
      { message: 'History Term 2 notes uploaded by Hussein.', time: '3 hours ago', read: false },
      { message: 'English Language materials updated.', time: '2 days ago', read: true }
    ]
  };

  private routerSub!: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // نقرأ الـ URL الحالي أول مرة
    this.updateGradeFromUrl(this.router.url);

    // نستمع لأي تغيير في الـ Route
    this.routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateGradeFromUrl(event.urlAfterRedirects);
        this.showNotifications = false; // نقفل القائمة عند تغيير الصفحة
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  private updateGradeFromUrl(url: string): void {
    // نستخرج اسم الـ route من الـ URL (مثلاً /grade-11 → grade-11)
    const segment = url.split('/').filter(Boolean).pop() || 'grade-10';
    this.currentGrade = segment
      .replace('grade-', 'Grade ')
      .replace(/\b\w/g, c => c.toUpperCase());

    this.notifications = this.notificationsByGrade[segment] || [];
  }

  get unreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }

  markAllRead(): void {
    this.notifications.forEach(n => (n.read = true));
  }
}
