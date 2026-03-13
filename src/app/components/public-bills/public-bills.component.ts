import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-public-bills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-8">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold text-gray-800 mb-2">💡 Utility Bills & Expenses</h1>
          <p class="text-gray-500">Transparency in hostel expenses</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div *ngFor="let bill of bills" class="bg-white p-6 rounded-lg shadow-lg border-l-4"
               [class]="getBillColor(bill.type)">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-bold text-gray-800">{{getBillTitle(bill.type)}}</h3>
              <span class="text-2xl">{{getBillIcon(bill.type)}}</span>
            </div>
            
            <p *ngIf="bill.amount" class="text-3xl font-bold text-gray-900 mb-2">₹{{bill.amount}}</p>
            <p *ngIf="bill.description" class="text-sm text-gray-600 mb-4">{{bill.description}}</p>
            
            <img *ngIf="bill.image" [src]="getImageUrl(bill.image)" 
                 class="w-full h-48 object-cover rounded border cursor-pointer"
                 (click)="viewImage(bill.image)">
            
            <p class="text-xs text-gray-400 mt-4">{{bill.date | date:'mediumDate'}}</p>
          </div>
        </div>
        
        <div *ngIf="bills.length === 0" class="text-center py-20">
          <p class="text-gray-400">No bills uploaded yet</p>
        </div>
      </div>
    </div>
  `
})  
export class PublicBillsComponent implements OnInit {
  bills: any[] = [];
  adminId: string = '';

  constructor(private route: ActivatedRoute, private apiService: ApiService) {}

  ngOnInit() {
    this.adminId = this.route.snapshot.params['adminId'];
    this.apiService.get(`public/bills/${this.adminId}`).subscribe(bills => {
      this.bills = bills;
    });
  }

  getImageUrl(path: string): string {
    if (!path) return '';
    if (path.startsWith('data:')) return path;
    const serverUrl = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
    return serverUrl + path;
  }

  getBillTitle(type: string): string {
    const titles: any = {
      'electricity': 'Electricity Bill',
      'water': 'Water Bill',
      'food_wastage': 'Food Wastage',
      'other': 'Other Expense'
    };
    return titles[type] || type;
  }

  getBillIcon(type: string): string {
    const icons: any = {
      'electricity': '⚡',
      'water': '💧',
      'food_wastage': '🗑️',
      'other': '📄'
    };
    return icons[type] || '📄';
  }

  getBillColor(type: string): string {
    const colors: any = {
      'electricity': 'border-yellow-400',
      'water': 'border-blue-400',
      'food_wastage': 'border-red-400',
      'other': 'border-gray-400'
    };
    return colors[type] || 'border-gray-400';
  }

  viewImage(image: string) {
    window.open(this.getImageUrl(image), '_blank');
  }
}
