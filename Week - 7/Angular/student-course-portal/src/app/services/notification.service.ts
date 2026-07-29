import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable()
export class NotificationService {
  // Instance-level notification messages state
  private notificationsSubject = new BehaviorSubject<string[]>([]);
  public notifications$: Observable<string[]> = this.notificationsSubject.asObservable();

  private instanceId: number = Math.floor(Math.random() * 10000);

  constructor() {
    console.log(`NotificationService instance created! ID: ${this.instanceId}`);
  }

  notify(message: string): void {
    const current = this.notificationsSubject.value;
    this.notificationsSubject.next([...current, `[ID:${this.instanceId}] ${message}`]);
  }

  getInstanceId(): number {
    return this.instanceId;
  }
}
