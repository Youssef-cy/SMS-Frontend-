import { Component, computed, Inject, OnInit, signal } from '@angular/core';
import { AddBtn } from "../../shared/add-btn/add-btn";
import { UserAvatar } from '../../shared/user-avatar/user-avatar';
import { NotificationI } from '../../core/model/notification-i';
import { NotificationApiService } from '../../core/service/NotificationApiService';
import { MatDialog } from '@angular/material/dialog';
import { CreateNotificationsComponent } from './add-notification/add-notification';
@Component({
  selector: 'app-notifications',
  imports: [AddBtn, UserAvatar],
  templateUrl: './notifications.html',
  styleUrl: './notifications.scss',
})
export class Notifications implements OnInit {

  constructor(private content: NotificationApiService, private dialog: MatDialog) {}

  data = signal<NotificationI[]>([]);
  search = signal('');

  filteredNotifications = computed(() => {

    const keyword = this.search().toLowerCase().trim();

    if (!keyword) return this.data();

    return this.data().filter(item =>
      item.title.toLowerCase().includes(keyword) ||
      item.message.toLowerCase().includes(keyword) ||
      item.priority.toLowerCase().includes(keyword) ||
      item.type.toLowerCase().includes(keyword)
    );

  });

  ngOnInit(): void {
    this.getAllNotification();
  }

  getAllNotification() {
    this.content.getAllNotification().subscribe({
      next: (data) => this.data.set(data),
      error: (err) => console.log(err)
    });
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.search.set(value);
  }


  openDialog(){
        const dialogRef = this.dialog.open(CreateNotificationsComponent, {
      width: '500px',
    });

    dialogRef.afterClosed().subscribe((published: boolean) => {
      if (published) {
        this.getAllNotification();
      }
    });
      }


}
