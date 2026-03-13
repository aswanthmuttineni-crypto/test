import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-public-hostel-info',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-8">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">🏠 Hostel Information</h1>
          <p class="text-gray-500 text-sm uppercase tracking-widest">Food Menu & Utility Bills</p>
        </div>

        <div class="bg-white rounded-2xl shadow-xl p-8 mb-8" *ngIf="todayBirthdays.length > 0">
          <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <span>🎂</span> Today's Birthdays
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let b of todayBirthdays" class="bg-gradient-to-br from-pink-50 to-white p-6 border-2 border-pink-200 rounded-lg">
              <div class="flex items-center gap-4">
                <span class="text-4xl">🎉</span>
                <div class="flex-1">
                  <h3 class="font-bold text-lg text-gray-800">{{b.name}}</h3>
                  <p class="text-xs text-pink-500 uppercase tracking-widest mt-1">Happy Birthday! 🎂</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <span>🍱</span> Weekly Food Menu
          </h2>
          <div *ngIf="menu.length === 0" class="text-center py-12">
            <span class="text-6xl opacity-20">🍽️</span>
            <p class="text-gray-400 mt-4 uppercase tracking-widest text-sm">No menu uploaded yet</p>
          </div>
          <div *ngIf="todayMenu" class="border-2 border-primary p-8 rounded-lg bg-gradient-to-br from-indigo-50 to-white mb-8">
            <div class="flex items-center justify-between mb-6">
              <h3 class="font-bold text-2xl text-primary uppercase tracking-wide flex items-center gap-3">
                <span>📅</span> Today's Menu - {{todayMenu.day}}
              </h3>
              <span class="text-xs bg-primary text-white px-4 py-2 rounded-full uppercase tracking-widest">Current</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="bg-white p-6 rounded-lg shadow-sm">
                <span class="text-gray-400 text-xs uppercase tracking-widest block mb-3">🍳 Breakfast</span>
                <p class="text-gray-800 font-bold text-lg">{{todayMenu.breakfast}}</p>
              </div>
              <div class="bg-white p-6 rounded-lg shadow-sm">
                <span class="text-gray-400 text-xs uppercase tracking-widest block mb-3">🍲 Lunch</span>
                <p class="text-gray-800 font-bold text-lg">{{todayMenu.lunch}}</p>
              </div>
              <div class="bg-white p-6 rounded-lg shadow-sm">
                <span class="text-gray-400 text-xs uppercase tracking-widest block mb-3">🌙 Dinner</span>
                <p class="text-gray-800 font-bold text-lg">{{todayMenu.dinner}}</p>
              </div>
            </div>
          </div>
          <details class="mb-4" *ngIf="menu.length > 0">
            <summary class="cursor-pointer text-sm text-gray-500 uppercase tracking-widest hover:text-primary transition-colors">View Full Week Menu</summary>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            <div *ngFor="let day of menu" class="border border-gray-100 p-6 rounded-lg hover:shadow-lg transition-all">
              <h3 class="font-bold text-lg text-primary mb-4 uppercase tracking-wide">{{day.day}}</h3>
              <div class="space-y-3 text-sm">
                <div>
                  <span class="text-gray-400 text-xs uppercase tracking-widest block mb-1">Breakfast</span>
                  <p class="text-gray-700 font-medium">{{day.breakfast}}</p>
                </div>
                <div>
                  <span class="text-gray-400 text-xs uppercase tracking-widest block mb-1">Lunch</span>
                  <p class="text-gray-700 font-medium">{{day.lunch}}</p>
                </div>
                <div>
                  <span class="text-gray-400 text-xs uppercase tracking-widest block mb-1">Dinner</span>
                  <p class="text-gray-700 font-medium">{{day.dinner}}</p>
                </div>
              </div>
            </div>
            </div>
          </details>
        </div>

        <div class="bg-white rounded-2xl shadow-xl p-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <span>📄</span> Recent Utility Bills
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let bill of bills" class="border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-all">
              <div class="p-4" [class]="getBillBgClass(bill.type)">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-2xl">{{getBillIcon(bill.type)}}</span>
                  <span class="text-xs font-bold uppercase tracking-widest" [class]="getBillTextClass(bill.type)">
                    {{getBillTitle(bill.type)}}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <div *ngIf="bill.image" class="mb-4 border border-gray-100 overflow-hidden rounded cursor-pointer" (click)="viewBillImage(bill.image)">
                  <img [src]="getImageUrl(bill.image)" class="w-full h-48 object-cover hover:scale-105 transition-transform">
                </div>
                <div *ngIf="!bill.image" class="mb-4 bg-gray-50 h-48 flex items-center justify-center rounded">
                  <span class="text-gray-300 text-5xl">📄</span>
                </div>
                <div class="flex justify-between items-center mb-2">
                  <span class="text-2xl font-bold text-gray-800">₹{{bill.amount}}</span>
                  <span class="text-xs text-gray-400 uppercase tracking-widest">{{bill.date | date:'dd MMM yyyy'}}</span>
                </div>
                <p class="text-sm text-gray-600" *ngIf="bill.description">{{bill.description}}</p>
              </div>
            </div>
          </div>
          <div *ngIf="bills.length === 0" class="text-center py-12">
            <span class="text-6xl opacity-20">📭</span>
            <p class="text-gray-400 mt-4 uppercase tracking-widest text-sm">No bills uploaded yet</p>
          </div>
        </div>

        <div class="text-center mt-8 text-gray-400 text-xs uppercase tracking-widest">
          Last Updated: {{lastUpdated | date:'medium'}}
        </div>
      </div>
    </div>
  `
})
export class PublicHostelInfoComponent implements OnInit {
  menu: any[] = [];
  bills: any[] = [];
  lastUpdated = new Date();
  todayMenu: any = null;
  todayBirthdays: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit() {
    const adminId = this.route.snapshot.paramMap.get('adminId');
    const apiUrl = window.location.hostname === 'localhost' 
      ? 'http://localhost:5000/api' 
      : '/api';
    
    console.log('Fetching hostel info for admin:', adminId);
    
    // Call both APIs
    this.http.get(`${apiUrl}/public/hostel-info/${adminId}`).subscribe((data: any) => {
      console.log('Hostel info received:', data);
      this.menu = data.menu || [];
      this.bills = data.bills || [];
      this.todayBirthdays = data.birthdays || [];
      this.lastUpdated = new Date();
      
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const today = days[new Date().getDay()];
      this.todayMenu = this.menu.find(m => m.day === today);
    }, (error) => {
      console.error('Error fetching hostel info:', error);
    });
    
    // Also call food API directly
    this.http.get(`${apiUrl}/food`).subscribe((menuData: any) => {
      console.log('Food API response:', menuData);
      if (menuData && menuData.length > 0) {
        this.menu = menuData;
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const today = days[new Date().getDay()];
        this.todayMenu = this.menu.find(m => m.day === today);
      }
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
      electricity: 'Electricity',
      water: 'Water',
      food_wastage: 'Food Wastage',
      other: 'Other'
    };
    return titles[type] || type;
  }

  getBillIcon(type: string): string {
    const icons: any = {
      electricity: '⚡',
      water: '💧',
      food_wastage: '🍽️',
      other: '📋'
    };
    return icons[type] || '📄';
  }

  getBillBgClass(type: string): string {
    const classes: any = {
      electricity: 'bg-yellow-50',
      water: 'bg-blue-50',
      food_wastage: 'bg-green-50',
      other: 'bg-gray-50'
    };
    return classes[type] || 'bg-gray-50';
  }

  getBillTextClass(type: string): string {
    const classes: any = {
      electricity: 'text-yellow-700',
      water: 'text-blue-700',
      food_wastage: 'text-green-700',
      other: 'text-gray-700'
    };
    return classes[type] || 'text-gray-700';
  }

  viewBillImage(imagePath: string) {
    window.open(this.getImageUrl(imagePath), '_blank');
  }
}
