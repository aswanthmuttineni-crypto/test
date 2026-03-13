import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject, Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Notification {
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
}

export interface Notice {
  _id?: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success';
  date: Date;
  adminId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new Subject<Notification>();
  notifications$ = this.notificationSubject.asObservable();

  private noticesSubject = new BehaviorSubject<Notice[]>([]);
  notices$ = this.noticesSubject.asObservable();

  constructor(private apiService: ApiService) {
    this.fetchNotices();
  }

  fetchNotices() {
    this.apiService.get('notices').subscribe(notices => {
      this.noticesSubject.next(notices);
    });
  }

  addNotice(notice: Partial<Notice>): Observable<any> {
    return this.apiService.post('notices', notice);
  }

  deleteNotice(id: string): Observable<any> {
    return this.apiService.delete(`notices/${id}`);
  }

  show(message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') {
    this.notificationSubject.next({
      message,
      type,
      timestamp: new Date()
    });
  }
}
