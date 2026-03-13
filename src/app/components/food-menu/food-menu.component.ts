import { Component } from '@angular/core';
import { FoodService, DailyMenu } from '../../services/food.service';
import { NotificationService } from '../../services/notification.service';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-food-menu',
  template: `
    <section class="min-h-[calc(100vh-5rem)] bg-amber-50/30 pb-10 sm:pb-12 md:pb-16 lg:pb-20 px-3 sm:px-4 md:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto space-y-16">
        <div class="text-center space-y-4 animate-fadeInUp">
          <h2 class="font-display text-5xl md:text-6xl font-bold text-amber-900 tracking-tight">Gourmet Canteen</h2>
          <div class="flex items-center justify-center gap-4">
            <div class="h-px w-10 bg-amber-200"></div>
            <p class="text-[10px] font-bold text-amber-600 uppercase tracking-[4px]">Daily Nutritional Excellence</p>
            <div class="h-px w-10 bg-amber-200"></div>
          </div>
        </div>

        <div class="flex flex-wrap justify-center gap-3 animate-fadeInUp" style="animation-delay: 0.1s">
          <button *ngFor="let item of menu$ | async" 
                  (click)="selectDay(item)"
                  [class]="selectedDay?.day === item.day 
                    ? 'px-8 py-3 rounded-full bg-amber-900 text-amber-50 shadow-lg scale-105 transition-all' 
                    : 'px-6 py-3 rounded-full bg-white text-amber-700 border border-amber-100 hover:bg-amber-50 transition-all font-medium'"
                  class="font-display tracking-wide capitalize">
            {{item.day}}
          </button>
        </div>

        <div class="bg-white rounded-[48px] p-8 md:p-16 shadow-2xl border border-amber-100/50 relative overflow-hidden animate-fadeInUp" 
             style="animation-delay: 0.2s" 
             *ngIf="selectedDay">
          
          <div class="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 border-b border-amber-50 pb-12">
             <div class="text-center md:text-left">
                <h3 class="text-3xl md:text-4xl font-display font-bold text-amber-900 mb-2">{{selectedDay.day}}'s Menu</h3>
                <p class="text-amber-600 text-[10px] font-bold uppercase tracking-widest">Handcrafted Home-Style Meals</p>
             </div>
             
             <div *ngIf="isAdmin$ | async" class="flex gap-4">
                <button (click)="broadcastMenu()" 
                        class="px-8 py-3 bg-indigo-600 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg hover:-translate-y-1">
                  Broadcast Menu 📢
                </button>
                <button *ngIf="!isEditing" (click)="enableEdit()" 
                        class="px-8 py-3 bg-amber-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black transition-all shadow-lg hover:-translate-y-1">
                  {{ (selectedDay.breakfast || selectedDay.lunch || selectedDay.dinner) ? 'Refine Menu' : 'Initiate Menu' }}
                </button>
                <div *ngIf="isEditing" class="flex gap-3">
                  <button (click)="saveEdit()" 
                          class="px-8 py-3 bg-emerald-600 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg">
                    Confirm Changes
                  </button>
                  <button (click)="cancelEdit()" 
                          class="px-8 py-3 bg-rose-500 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-rose-600 transition-all">
                    Discard
                  </button>
                </div>
             </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12" *ngIf="!isEditing">
            <div class="group p-10 bg-amber-50/50 rounded-[40px] border border-amber-100/50 hover:bg-amber-100/50 transition-colors text-center">
              <div class="text-5xl mb-6 group-hover:scale-110 transition-transform">☕</div>
              <h4 class="text-[10px] font-bold uppercase tracking-[4px] text-amber-800 mb-6">Sunrise Breakfast</h4>
              <p class="text-amber-950 font-medium leading-relaxed" [class.italic]="!selectedDay.breakfast" [class.text-amber-300]="!selectedDay.breakfast">
                {{selectedDay.breakfast || 'Preparation in progress'}}
              </p>
            </div>
            
            <div class="group p-10 bg-amber-50/50 rounded-[40px] border border-amber-100/50 hover:bg-amber-100/50 transition-colors text-center">
              <div class="text-5xl mb-6 group-hover:scale-110 transition-transform">🍛</div>
              <h4 class="text-[10px] font-bold uppercase tracking-[4px] text-amber-800 mb-6">Midday Feast</h4>
              <p class="text-amber-950 font-medium leading-relaxed" [class.italic]="!selectedDay.lunch" [class.text-amber-300]="!selectedDay.lunch">
                {{selectedDay.lunch || 'Consulting the Chef'}}
              </p>
            </div>
            
            <div class="group p-10 bg-amber-50/50 rounded-[40px] border border-amber-100/50 hover:bg-amber-100/50 transition-colors text-center">
              <div class="text-5xl mb-6 group-hover:scale-110 transition-transform">🥘</div>
              <h4 class="text-[10px] font-bold uppercase tracking-[4px] text-amber-800 mb-6">Twilight Dinner</h4>
              <p class="text-amber-950 font-medium leading-relaxed" [class.italic]="!selectedDay.dinner" [class.text-amber-300]="!selectedDay.dinner">
                {{selectedDay.dinner || 'Curating the evening spread'}}
              </p>
            </div>
          </div>

          <!-- Edit Mode Input Form -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8" *ngIf="isEditing">
             <div class="space-y-4">
               <h4 class="text-[10px] font-bold uppercase tracking-widest text-amber-600">Breakfast Log</h4>
               <textarea [(ngModel)]="editBreakfast" rows="6" 
                         class="w-full bg-amber-50/50 border-amber-200 rounded-2xl p-6 focus:ring-amber-500 focus:border-amber-500 text-amber-900 text-sm placeholder:text-amber-200"
                         placeholder="e.g. Idli, Sambar, Chutney..."></textarea>
             </div>
             <div class="space-y-4">
                <h4 class="text-[10px] font-bold uppercase tracking-widest text-amber-600">Lunch Log</h4>
                <textarea [(ngModel)]="editLunch" rows="6" 
                          class="w-full bg-amber-50/50 border-amber-200 rounded-2xl p-6 focus:ring-amber-500 focus:border-amber-500 text-amber-900 text-sm placeholder:text-amber-200"
                          placeholder="e.g. Veg Biryani, Raitha..."></textarea>
             </div>
             <div class="space-y-4">
                <h4 class="text-[10px] font-bold uppercase tracking-widest text-amber-600">Dinner Log</h4>
                <textarea [(ngModel)]="editDinner" rows="6" 
                          class="w-full bg-amber-50/50 border-amber-200 rounded-2xl p-6 focus:ring-amber-500 focus:border-amber-500 text-amber-900 text-sm placeholder:text-amber-200"
                          placeholder="e.g. Roti, Paneer Butter Masala..."></textarea>
             </div>
          </div>
          
          <div class="mt-20 pt-12 border-t border-amber-50 text-center" *ngIf="!isEditing">
            <button (click)="notifyMe()" 
                    class="group inline-flex items-center gap-4 py-4 px-10 bg-amber-100/50 rounded-full hover:bg-amber-900 hover:text-white transition-all duration-500">
              <span class="text-xl animate-bounce">🔔</span>
              <span class="text-[11px] font-bold uppercase tracking-widest">Enlist for Breakfast Notifications</span>
            </button>
          </div>
        </div>

        <!-- Component Internal Toast (Modernized) -->
        <div class="fixed bottom-4 left-4 right-4 md:bottom-12 md:left-auto md:right-12 z-[1001] pointer-events-none" *ngIf="toastMessage">
          <div class="animate-slideIn bg-gray-900 text-white px-8 py-4 rounded-full shadow-2xl border border-white/10 flex items-center gap-4">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-[10px] font-bold uppercase tracking-widest">{{toastMessage}}</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class FoodMenuComponent {
  menu$: Observable<DailyMenu[]>;
  isAdmin$: Observable<boolean>;
  
  selectedDay: DailyMenu | null = null;
  toastMessage = '';
  
  // Edit State
  isEditing = false;
  editBreakfast = '';
  editLunch = '';
  editDinner = '';

  constructor(
    private foodService: FoodService, 
    private notificationService: NotificationService,
    private authService: AuthService,
    private alertService: AlertService
  ) {
    this.menu$ = this.foodService.menu$;
    this.isAdmin$ = this.authService.isAdmin$;

    this.menu$.subscribe(menu => {
      if (!this.selectedDay && menu.length > 0) {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const today = days[new Date().getDay()];
        this.selectedDay = menu.find(d => d.day === today) || menu[0];
      } else if (this.selectedDay) {
        // Refresh selected day if menu updates
        this.selectedDay = menu.find(d => d.day === this.selectedDay!.day) || menu[0];
      }
    });

    this.notificationService.notifications$.subscribe(notification => {
      this.toastMessage = notification.message;
      setTimeout(() => this.toastMessage = '', 3000);
    });

    this.foodService.refreshMenu();
  }

  broadcastMenu() {
    if (!this.selectedDay) return;
    
    const menuSummary = `Today's (${this.selectedDay.day}) Menu:\n☕ ${this.selectedDay.breakfast || 'TBD'}\n🍛 ${this.selectedDay.lunch || 'TBD'}\n🥘 ${this.selectedDay.dinner || 'TBD'}`;
    
    this.alertService.broadcastAlert({
      title: '🍽️ Today’s Food Menu',
      content: menuSummary,
      type: 'info'
    }).subscribe(() => {
      this.notificationService.show('Menu broadcasted to all residents!', 'success');
      
      // WhatsApp manual action
      const waText = `*Today's Food Menu (${this.selectedDay?.day})* 🍽️\n\n*Breakfast:* ${this.selectedDay?.breakfast || 'TBD'}\n*Lunch:* ${this.selectedDay?.lunch || 'TBD'}\n*Dinner:* ${this.selectedDay?.dinner || 'TBD'}\n\n_Enjoy your meals!_`;
      window.open(`https://wa.me/?text=${encodeURIComponent(waText)}`, '_blank');
    });
  }

  selectDay(day: DailyMenu) {
    this.selectedDay = day;
    this.isEditing = false; // Reset edit mode on switch
  }

  notifyMe() {
    this.notificationService.show("You'll be notified 30 mins before breakfast starts!");
  }

  // Edit Logic
  enableEdit() {
    if (!this.selectedDay) return;
    this.isEditing = true;
    this.editBreakfast = this.selectedDay.breakfast;
    this.editLunch = this.selectedDay.lunch;
    this.editDinner = this.selectedDay.dinner;
  }

  cancelEdit() {
    this.isEditing = false;
  }

  saveEdit() {
    if (!this.selectedDay) return;

    const updatedDay: DailyMenu = {
      ...this.selectedDay,
      breakfast: this.editBreakfast,
      lunch: this.editLunch,
      dinner: this.editDinner,
    };

    this.foodService.updateDayMenu(updatedDay);
    this.notificationService.show('Menu updated successfully!', 'success');
    this.isEditing = false;
  }
}
