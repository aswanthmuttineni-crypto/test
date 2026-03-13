import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiService } from './api.service';

export interface Complaint {
  _id?: string;
  residentName: string;
  residentPhone: string;
  category: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  resolution?: string;
  adminId: string;
  createdAt?: string;
  updatedAt?: string;
  timestamp?: string;
  date?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ComplaintService {
  private complaintsSubject = new BehaviorSubject<Complaint[]>([]);
  complaints$ = this.complaintsSubject.asObservable();

  constructor(private apiService: ApiService) {
    this.initializeComplaints();
  }

  private initializeComplaints() {
    this.fetchComplaints().subscribe();
  }

  fetchComplaints(): Observable<Complaint[]> {
    return this.apiService.get('complaints').pipe(
      tap(complaints => this.complaintsSubject.next(complaints))
    );
  }

  fileComplaint(category: string, description: string): Observable<Complaint> {
    return this.apiService.post('complaints', { category, description }).pipe(
      tap(() => this.fetchComplaints().subscribe())
    );
  }

  updateComplaintStatus(id: string, status: string, resolution?: string): Observable<Complaint> {
    return this.apiService.patch(`complaints/${id}`, { status, resolution }).pipe(
      tap(() => this.fetchComplaints().subscribe())
    );
  }
}
