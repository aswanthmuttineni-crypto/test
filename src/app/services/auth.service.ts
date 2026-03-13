import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { NotificationService } from './notification.service';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAdminSubject = new BehaviorSubject<boolean>(false);
  isAdmin$ = this.isAdminSubject.asObservable();

  private residentSubject = new BehaviorSubject<any>(null);
  resident$ = this.residentSubject.asObservable();

  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private router: Router, private notificationService: NotificationService, private apiService: ApiService) {
    const isLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
    this.isAdminSubject.next(isLoggedIn);
    
    const storedResident = localStorage.getItem('currentResident');
    if (storedResident) {
      this.residentSubject.next(JSON.parse(storedResident));
    }
    this.updateLoginStatus();
  }

  private updateLoginStatus() {
    const hasToken = !!localStorage.getItem('token');
    this.isLoggedInSubject.next(hasToken);
  }

  register(name: string, phone: string, password: string): Observable<any> {
    return this.apiService.post('auth/register', { name, phone, password, role: 'admin' });
  }

  login(phone: string, password: string): void {
    this.apiService.post('auth/login', { phone, password, role: 'admin' }).subscribe({
      next: (res: any) => {
        this.isAdminSubject.next(true);
        localStorage.setItem('isAdminLoggedIn', 'true');
        localStorage.setItem('token', res.token);
        this.updateLoginStatus();
        this.notificationService.show('Logged in as Admin', 'success');
        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        this.notificationService.show(err.error?.msg || 'Invalid Credentials', 'error');
      }
    });
  }

  residentLogin(name: string, phone: string, allRooms: any[]) {
    this.apiService.post('auth/login', { name, phone, role: 'resident' }).subscribe({
        next: (res: any) => {
            // Find room details from allRooms (since we still need roomNo/monthlyPrice for display)
            let foundBed: any = null;
            let foundRoom: any = null;

            for (const room of allRooms) {
                const bed = room.beds.find((b: any) => b.phone === phone);
                if (bed) {
                    foundBed = bed;
                    foundRoom = room;
                    break;
                }
            }

            const residentData = foundBed ? 
                { ...foundBed, roomNo: foundRoom.roomId || foundRoom.id, roomType: foundRoom.type, monthlyPrice: foundBed.monthlyRent || foundRoom.price, maintenancePrice: foundBed.maintenancePrice || 0 } :
                { residentName: name, phone: phone };

            this.residentSubject.next(residentData);
            this.isAdminSubject.next(false);
            localStorage.setItem('currentResident', JSON.stringify(residentData));
            localStorage.removeItem('isAdminLoggedIn');
            localStorage.setItem('token', res.token);
            this.updateLoginStatus();
            this.notificationService.show(`Welcome back, ${name}!`, 'success');
            this.router.navigate(['/dashboard']);
        },
        error: (err) => {
            this.notificationService.show('Resident not found or Error logging in.', 'error');
        }
    });
  }

  getProfile(): Observable<any> {
    return this.apiService.get('auth/me');
  }

  getResidentProfile(phone: string): Observable<any> {
    return this.apiService.get(`auth/me/${phone}`);
  }

  updateProfile(data: any): Observable<any> {
    return this.apiService.put('auth/profile', data);
  }

  refreshResidentProfile(): void {
    this.getProfile().subscribe({
      next: (profile: any) => {
        this.residentSubject.next(profile);
        localStorage.setItem('currentResident', JSON.stringify(profile));
      }
    });
  }

  logout() {
    this.isAdminSubject.next(false);
    this.residentSubject.next(null);
    localStorage.removeItem('isAdminLoggedIn');
    localStorage.removeItem('currentResident');
    localStorage.removeItem('token');
    this.updateLoginStatus();
    this.notificationService.show('Logged out successfully', 'info');
    this.router.navigate(['/']);
  }
}
