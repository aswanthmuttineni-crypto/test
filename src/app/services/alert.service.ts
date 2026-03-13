import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Alert {
  _id?: string;
  phone: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success';
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private alertsSubject = new BehaviorSubject<Alert[]>([]);
  alerts$ = this.alertsSubject.asObservable();

  constructor(private apiService: ApiService) {}

  fetchResidentAlerts() {
    this.apiService.get('alerts/me').subscribe(alerts => {
      this.alertsSubject.next(alerts);
    });
  }

  sendAlert(alert: Partial<Alert>): Observable<any> {
    return this.apiService.post('alerts', alert);
  }

  broadcastAlert(alert: Partial<Alert>): Observable<any> {
    return this.apiService.post('alerts/broadcast', alert);
  }

  deleteAlert(id: string): Observable<any> {
    return this.apiService.delete(`alerts/${id}`);
  }
}
