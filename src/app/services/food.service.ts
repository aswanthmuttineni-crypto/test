import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface DailyMenu {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
}

import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class FoodService {
  private menuSubject = new BehaviorSubject<DailyMenu[]>([]);
  menu$ = this.menuSubject.asObservable();

  constructor(private apiService: ApiService) {
    this.initializeMenu();
  }

  private initializeMenu() {
    this.apiService.get('food').subscribe(menu => {
        const normalizedMenu = this.normalizeMenu(menu || []);
        this.menuSubject.next(normalizedMenu);
    });
  }

  private normalizeMenu(existingMenu: any[]): DailyMenu[] {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return days.map(day => {
        const found = existingMenu.find(m => m.day === day);
        if (found) {
            return {
                day: found.day,
                breakfast: found.breakfast || '',
                lunch: found.lunch || '',
                dinner: found.dinner || ''
            };
        }
        return {
            day,
            breakfast: '',
            lunch: '',
            dinner: ''
        };
    });
  }



  refreshMenu() {
    this.initializeMenu();
  }

  updateDayMenu(dayMenu: DailyMenu) {
    this.apiService.patch('food', dayMenu).subscribe(() => {
        this.refreshMenu();
    });
  }
}
