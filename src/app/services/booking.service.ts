import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { map } from 'rxjs/operators';

export interface PaymentRecord {
  month: string;
  monthKey?: string;
  status: 'Paid' | 'Pending';
  amount: number;
  date?: string | Date;
}
export interface Bed {
  id: string;
  number: number;
  isOccupied: boolean;
  residentName?: string;
  phone?: string;
  address?: string;
  addressProof?: string;
  profilePic?: string;
  joinDate?: string;
  maintenancePrice?: number;
  monthlyRent?: number;
  paymentHistory?: PaymentRecord[];
  lastUpdated?: string | Date;
}

export interface Room {
  id: string;
  type: '4-Sharing' | '3-Sharing' | '2-Sharing' | 'Single';
  price: number;
  beds: Bed[];
  image: string;
  features: string[];
}

import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private roomsSubject = new BehaviorSubject<Room[]>([]);
  rooms$ = this.roomsSubject.asObservable();

  allResidents$ = this.rooms$.pipe(
    map(rooms => {
      const residents: any[] = [];
      rooms.forEach(room => {
        room.beds.forEach(bed => {
          if (bed.isOccupied) {
            residents.push({
              ...bed,
              roomNo: room.id,
              roomType: room.type,
              price: room.price
            });
          }
        });
      });
      return residents;
    })
  );

  constructor(private apiService: ApiService) {
    this.initializeRooms();
  }

  private initializeRooms() {
    this.apiService.get('rooms').subscribe(rooms => {
      if (rooms && rooms.length > 0) {
        // Map backend roomId to id
        const mappedRooms = rooms.map((r: any) => ({
          ...r,
          id: r.roomId || r.id,
          beds: r.beds.map((b: any) => ({ ...b, id: b.bedId || b.id }))
        }));
        this.roomsSubject.next(mappedRooms);
      } else {
        this.resetMockData();
      }
    });
  }

  resetMockData() {
    const mockRooms: Room[] = [];
    
    // In a real scenario, we'd loop and post each or have a bulk route. 
    // For now, let's assume the DB will be seeded or we just seed it here.
    if (mockRooms.length === 0) return;
    mockRooms.forEach(room => {
       this.apiService.post('rooms', { 
           roomId: room.id, 
           type: room.type, 
           price: room.price, 
           image: room.image, 
           features: room.features,
           beds: room.beds.map(b => ({ ...b, bedId: b.id }))
       }).subscribe();
    });
    
    this.roomsSubject.next(mockRooms);
  }

  bookBed(roomId: string, bedId: string, residentName: string, phone: string, maintenance: number, monthlyRent: number, address: string, addressProof: string, profilePic: string, joinDate: string): Observable<any> {
    return this.apiService.post('rooms/book', { 
        roomId, 
        bedId, 
        residentName, 
        phone, 
        maintenancePrice: maintenance, 
        monthlyRent,
        address,
        addressProof,
        profilePic,
        joinDate
    }).pipe(
      tap(() => {
        console.log('Booking successful, refreshing rooms...');
        this.initializeRooms();
      })
    );
  }

  refreshRooms() {
    console.log('Refreshing rooms data...');
    this.apiService.get('rooms').subscribe({
      next: (rooms) => {
        if (rooms && rooms.length > 0) {
          const mappedRooms = rooms.map((r: any) => ({
            ...r,
            id: r.roomId || r.id,
            beds: r.beds.map((b: any) => ({ ...b, id: b.bedId || b.id }))
          }));
          this.roomsSubject.next(mappedRooms);
          console.log('Rooms refreshed successfully:', mappedRooms.length);
        }
      },
      error: (err) => console.error('Failed to refresh rooms:', err)
    });
  }

  updateBedRent(roomId: string, bedId: string, newRent: number): void {
    this.apiService.patch('rooms/rent', { roomId, bedId, newRent }).subscribe(() => {
        this.initializeRooms();
    });
  }

  togglePaymentStatus(roomId: string, bedId: string): void {
    const currentRooms = this.roomsSubject.value;
    const room = currentRooms.find(r => r.id === roomId);
    const bed = room?.beds.find(b => b.id === bedId);
    if (bed && bed.paymentHistory) {
        const hasPending = bed.paymentHistory.some(record => record.status !== 'Paid');
        const newStatus = hasPending ? 'Paid' : 'Pending';
        this.apiService.patch('rooms/payment-status', { roomId, bedId, status: newStatus }).subscribe(() => {
            this.initializeRooms();
        });
    }
  }

  vacateBed(roomId: string, bedId: string): void {
    this.apiService.post('rooms/vacate', { roomId, bedId }).subscribe(() => {
        this.initializeRooms();
    });
  }

  addRoom(room: Room) {
    this.apiService.post('rooms', { 
        roomId: room.id, 
        type: room.type, 
        price: room.price, 
        image: room.image, 
        features: room.features,
        beds: room.beds.map(b => ({ ...b, bedId: b.id }))
    }).subscribe(() => {
        this.initializeRooms();
    });
  }

  generateBeds(roomId: string, count: number): Bed[] {
    const beds: Bed[] = [];
    for (let i = 1; i <= count; i++) {
        beds.push({
            id: `${roomId}-${i}`,
            number: i,
            isOccupied: false
        });
    }
    return beds;
  }

  deleteRoom(roomId: string) {
    // Assuming DELETE /api/rooms/:id
    this.apiService.delete(`rooms/${roomId}`).subscribe(() => {
        this.initializeRooms();
    });
  }

  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.apiService.upload('upload', formData);
  }

  private updateRooms(rooms: Room[]) {
    this.roomsSubject.next(rooms);
    // localStorage.setItem('hostelRooms', JSON.stringify(rooms)); // Retired
  }
}
