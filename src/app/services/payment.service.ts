import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { NotificationService } from './notification.service';
import { ApiService } from './api.service';

export interface Transaction {
  id: string;
  amount: number;
  date: Date;
  type: 'Rent' | 'Mess' | 'Other';
  status: 'Success' | 'Pending' | 'Failed';
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private balanceSubject = new BehaviorSubject<number>(0);
  balance$ = this.balanceSubject.asObservable();

  private transactionsSubject = new BehaviorSubject<Transaction[]>([]);
  transactions$ = this.transactionsSubject.asObservable();

  constructor(private notificationService: NotificationService, private apiService: ApiService) {
    this.initializePayments();
  }

  private initializePayments() {
    this.apiService.get('payments/me').subscribe(txns => {
      this.transactionsSubject.next(txns);
    });
    this.fetchBalance();
  }

  fetchBalance() {
    this.apiService.get('payments/balance').subscribe({
      next: (res: any) => {
        this.balanceSubject.next(res.balance || 0);
      },
      error: (err) => {
        console.error('Failed to fetch balance:', err);
      }
    });
  }

  makePayment(amount: number, type: 'Rent' | 'Mess' | 'Other') {
    const storedResident = localStorage.getItem('currentResident');
    if (!storedResident) return;
    const resident = JSON.parse(storedResident);

    this.apiService.post('payments', { residentPhone: resident.phone, amount, type }).subscribe({
        next: (txn) => {
            const currentTransactions = this.transactionsSubject.value;
            this.transactionsSubject.next([txn, ...currentTransactions]);
            
            // Re-fetch balance from backend for accuracy
            this.fetchBalance();
            
            this.apiService.post('alerts', {
                phone: resident.phone,
                title: 'Payment Recorded',
                content: `Your payment of ₹${amount} for ${type} has been recorded. Status: Pending management confirmation.`,
                type: 'info'
            }).subscribe();
            
            this.notificationService.show(`Payment of ₹${amount} recorded!`, 'success');
        },
        error: (err) => {
            this.notificationService.show('Payment failed. Please try again.', 'error');
        }
    });
  }

  generateMonthlyBills() {
    return this.apiService.post('payments/generate-bills', {});
  }
}
