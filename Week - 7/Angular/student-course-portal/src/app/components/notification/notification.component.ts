import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';

/**
 * COMPONENT-LEVEL PROVIDER EXPLANATION (Hands-On 6 Step 67):
 * Providing NotificationService in the component's `providers: [NotificationService]` array
 * overrides the root injector. Angular creates a new, separate instance of NotificationService
 * scoped specifically to this component hierarchy and its children.
 * This guarantees isolated component state (e.g. form wizards or notification feeds).
 */
@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  providers: [NotificationService],
  template: `
    <div class="notification-box">
      <h5>🔔 Scoped Notification Panel (Instance ID: {{ instanceId }})</h5>
      <button (click)="sendTestNotification()" class="btn-notify">Trigger Scoped Event</button>
      <ul>
        <li *ngFor="let note of (notificationService.notifications$ | async)">
          {{ note }}
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .notification-box {
      background: #fffbeb;
      border: 1px solid #fde68a;
      padding: 1rem;
      border-radius: 10px;
      margin-top: 1rem;
    }
    .notification-box h5 { color: #92400e; margin-bottom: 0.5rem; }
    .btn-notify {
      background: #d97706; color: white; border: none; padding: 0.35rem 0.75rem; border-radius: 6px; font-weight: 600; cursor: pointer;
    }
    ul { margin-top: 0.5rem; padding-left: 1.25rem; font-size: 0.85rem; color: #78350f; }
  `]
})
export class NotificationComponent implements OnInit {
  instanceId: number = 0;

  constructor(public notificationService: NotificationService) {}

  ngOnInit(): void {
    this.instanceId = this.notificationService.getInstanceId();
    this.notificationService.notify('NotificationComponent initialized');
  }

  sendTestNotification(): void {
    this.notificationService.notify('Scoped action triggered at ' + new Date().toLocaleTimeString());
  }
}
