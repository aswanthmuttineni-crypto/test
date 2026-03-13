import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp: string;
}

import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);
  users$ = this.usersSubject.asObservable();

  constructor(private apiService: ApiService) {
    this.refreshInquiries();
  }

  private refreshInquiries() {
    this.apiService.get('inquiries').subscribe({
      next: (data) => this.usersSubject.next(data || []),
      error: () => console.log('Not authorized to view inquiries or server error')
    });
  }

  addUser(user: User, adminId?: string) {
    if (!adminId) {
       console.error('adminId is required for inquiries');
       return;
    }

    this.apiService.post('inquiries', { ...user, adminId }).subscribe(() => {
        this.refreshInquiries();
    });
  }
}
