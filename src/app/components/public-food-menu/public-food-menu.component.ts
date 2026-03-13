import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-public-food-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-emerald-50 to-white p-8">
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold text-gray-800 mb-2">🍱 Weekly Food Menu</h1>
          <p class="text-gray-500">Scan this QR code anytime to view the menu</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let day of menu" class="bg-white p-6 rounded-lg shadow-lg border-2 border-emerald-100">
            <h3 class="text-xl font-bold text-emerald-600 mb-4">{{day.day}}</h3>
            <div class="space-y-3">
              <div>
                <p class="text-xs text-gray-400 uppercase font-bold">Breakfast</p>
                <p class="text-sm text-gray-700">{{day.breakfast}}</p>
              </div>
              <div>
                <p class="text-xs text-gray-400 uppercase font-bold">Lunch</p>
                <p class="text-sm text-gray-700">{{day.lunch}}</p>
              </div>
              <div>
                <p class="text-xs text-gray-400 uppercase font-bold">Dinner</p>
                <p class="text-sm text-gray-700">{{day.dinner}}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})  
export class PublicFoodMenuComponent implements OnInit {
  menu: any[] = [];
  adminId: string = '';

  constructor(private route: ActivatedRoute, private apiService: ApiService) {}

  ngOnInit() {
    this.adminId = this.route.snapshot.params['adminId'];
    this.apiService.get(`public/food-menu/${this.adminId}`).subscribe(menu => {
      this.menu = menu;
    });
  }
}
