import { Component } from '@angular/core';
import { PaymentService, Transaction } from '../../services/payment.service';
import {
  NotificationService,
  Notice,
} from '../../services/notification.service';
import { FoodService, DailyMenu } from '../../services/food.service';
import { AlertService, Alert } from '../../services/alert.service';
import { AuthService } from '../../services/auth.service';
import { BookingService, Room, Bed } from '../../services/booking.service';
import { ComplaintService, Complaint } from '../../services/complaint.service';
import { ApiService } from '../../services/api.service';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-dashboard',
  template: `
    <section class="dashboard-shell min-h-[calc(100vh-5rem)] pb-8 sm:pb-10 md:pb-12 lg:pb-16 px-3 sm:px-4 md:px-6 lg:px-8">
      <div class="max-w-[1400px] mx-auto">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <h2 class="font-display text-3xl md:text-4xl lg:text-5xl font-light text-primary tracking-tight">
            {{ (isAdmin$ | async) ? 'Admin' : 'Resident' }} Dashboard
          </h2>
            </div>
          <div class="flex items-center gap-4" *ngIf="isAdmin$ | async">
            <div class="text-right hidden sm:block">
              <p class="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Last Synced</p>
              <p class="text-[10px] font-bold text-primary">{{ lastUpdated | date:'mediumTime' }}</p>
            </div>
            <!-- <button (click)="refreshData()" 
                    [class.animate-spin]="isRefreshing"
                    class="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100/20 hover:shadow-xl transition-all active:scale-95 group">
              <span class="text-xl group-hover:scale-110 transition-transform">🔄</span>
            </button> -->
          </div>
        </div>

        <!-- Incomplete Profile Banner -->
        <div class="mb-10 animate-[fadeInDown_0.6s_ease-out]" *ngIf="!(isAdmin$ | async) && (resident$ | async) as res">
          <div *ngIf="!res.profilePic || !res.address || !res.addressProof" 
               class="bg-amber-50 border-2 border-dashed border-amber-200 p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-amber-100/20">
            <div class="flex items-center gap-4 text-center md:text-left">
              <span class="text-3xl animate-bounce">🚨</span>
              <div class="flex-1">
                <h3 class="font-bold text-amber-900 uppercase tracking-widest text-[10px] mb-1">Incomplete Profile Identity</h3>
                <p class="text-xs text-amber-700 font-medium">Your profile is missing essential identity documents. Please complete your registration to avoid service interruption.</p>
              </div>
            </div>
            <a routerLink="/profile" class="w-full md:w-auto px-8 py-3 bg-amber-900 text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-black transition-all shadow-lg shadow-amber-900/20 text-center whitespace-nowrap">
              Complete Profile Now
            </a>
          </div>
        </div>
        
        <div class="bg-white border-2 border-indigo-100 p-6 md:p-10 mb-12 relative overflow-hidden shadow-2xl shadow-indigo-100/30 group animate-[fadeInUp_0.8s_ease-out]" 
             *ngIf="!(isAdmin$ | async) && (resident$ | async) as res">
           <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>
           
           <div class="flex flex-col md:flex-row gap-10 md:items-center">
             <div class="relative w-28 h-28 rounded-full overflow-hidden flex items-center justify-center bg-indigo-50 border-4 border-white shadow-xl text-4xl text-primary transition-transform duration-500 group-hover:scale-110">
                <img [src]="getImageUrl(res.profilePic)" *ngIf="res.profilePic" class="w-full h-full object-cover">
                <span *ngIf="!res.profilePic">👤</span>
             </div>
             <div class="flex-1 text-center md:text-left">
               <h2 class="font-display text-4xl font-semibold text-gray-800 mb-3 tracking-tight">{{res.residentName}}</h2>
               <div class="flex flex-wrap justify-center md:justify-start items-center gap-4 text-gray-500 font-light tracking-wide">
                    <span class="flex items-center gap-2">📞 {{res.phone}}</span>
                    <span class="hidden md:inline text-indigo-100">|</span>
                    <span class="inline-flex items-center px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">
                        {{ res.roomNo ? 'Room ' + res.roomNo + ' (Bed ' + res.number + ')' : 'No bed assigned yet' }}
                    </span>
               </div>
             </div>
             
             <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full md:w-auto">
                 <div class="bg-gray-50/80 p-6 md:px-8 border border-gray-100 rounded-none transition-all duration-300 hover:bg-white hover:shadow-lg">
                   <label class="block text-[9px] uppercase tracking-[3px] font-bold text-gray-400 mb-3">Maintenance Fee</label>
                   <span class="text-2xl font-bold text-gray-800 tracking-tight">₹{{res.maintenancePrice}}</span>
                 </div>
                  <div class="bg-primary/5 p-6 md:px-8 border border-primary/10 rounded-none transition-all duration-300 hover:bg-white hover:shadow-lg">
                    <label class="block text-[9px] uppercase tracking-[3px] font-bold text-primary/60 mb-3">Monthly Rent</label>
                    <span class="text-2xl font-bold text-primary tracking-tight">₹{{res.monthlyRent || res.monthlyPrice}}</span>
                  </div>
             </div>
           </div>
        </div>

        <!-- Role-based Tab Navigation -->
        <div class="mt-8">
          <div class="dashboard-tabbar flex flex-wrap gap-2 mb-10 border-b border-gray-100 pb-1">
            <button *ngIf="isAdmin$ | async" (click)="activeTab = 'residents'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'residents' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Residents
            </button>
            <button *ngIf="!(isAdmin$ | async)" (click)="activeTab = 'overview'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'overview' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Overview
            </button>
            <button *ngIf="isAdmin$ | async" (click)="activeTab = 'rooms'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'rooms' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Rooms
            </button>
            <button *ngIf="isAdmin$ | async" (click)="activeTab = 'food'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'food' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Food Menu
            </button>
            <button (click)="activeTab = 'notices'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'notices' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Communications
            </button>
            <button (click)="activeTab = 'complaints'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'complaints' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Complaints
            </button>
            <button *ngIf="isAdmin$ | async" (click)="activeTab = 'analytics'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'analytics' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Analytics
            </button>
            <button *ngIf="isAdmin$ | async" (click)="activeTab = 'qr-bills'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'qr-bills' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                QR & Bills
            </button>
            <button *ngIf="isAdmin$ | async" (click)="activeTab = 'birthdays'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'birthdays' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Birthdays
            </button>
            <button *ngIf="isAdmin$ | async" (click)="activeTab = 'expenses'" 
                    class="px-6 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 border-b-2"
                    [class]="activeTab === 'expenses' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'">
                Expenses
            </button>
          </div>

          <!-- Residents Tab -->
          <div *ngIf="activeTab === 'residents'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8 sm:mb-12" *ngIf="allResidents$ | async as residents">
              <div class="bg-white p-5 border border-gray-100 shadow-sm transition-all hover:shadow-md cursor-pointer" (click)="residentFilter = 'all'">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">👥 Total Residents</label>
                <div class="text-xl font-bold text-gray-800 tracking-tight">{{ residents.length || 0 }}</div>
                <div class="mt-2 h-1 w-full bg-gray-50 rounded-full overflow-hidden">
                  <div class="h-full bg-primary" [style.width.%]="100"></div>
                </div>
              </div>
              <div class="bg-white p-5 border border-gray-100 shadow-sm transition-all hover:shadow-md cursor-pointer" (click)="residentFilter = 'kyc_pending'">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-amber-500 mb-2">📄 KYC Pending</label>
                <div class="text-xl font-bold text-amber-600 tracking-tight">{{ getKYCPendingCount(residents) }}</div>
                <div class="mt-2 h-1 w-full bg-amber-50 rounded-full overflow-hidden">
                  <div class="h-full bg-amber-500" [style.width.%]="residents.length ? (getKYCPendingCount(residents) / residents.length) * 100 : 0"></div>
                </div>
              </div>
              <div class="bg-white p-5 border border-gray-100 shadow-sm transition-all hover:shadow-md cursor-pointer" (click)="residentFilter = 'payment_pending'">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-red-500 mb-2">⏳ Payment Pending</label>
                <div class="text-xl font-bold text-red-600 tracking-tight">{{ getPaymentPendingCount(residents) }}</div>
                <div class="mt-2 h-1 w-full bg-red-50 rounded-full overflow-hidden">
                  <div class="h-full bg-red-500" [style.width.%]="residents.length ? (getPaymentPendingCount(residents) / residents.length) * 100 : 0"></div>
                </div>
              </div>
              <div class="bg-white p-5 border border-gray-100 shadow-sm transition-all hover:shadow-md">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-indigo-500 mb-2">🛏️ Vacant Beds</label>
                <div class="text-xl font-bold text-indigo-600 tracking-tight">{{ getVacantBeds(rooms$ | async) }}</div>
                <div class="mt-2 text-[8px] font-bold text-gray-300 uppercase tracking-widest">Available Now</div>
              </div>
              <div class="bg-white p-5 border border-gray-100 shadow-sm transition-all hover:shadow-md">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-emerald-500 mb-2">💰 Monthly Revenue</label>
                <div class="text-xl font-bold text-emerald-600 tracking-tight">₹{{ calculateRevenue(residents) }}</div>
                <div class="mt-2 text-[8px] font-bold text-gray-300 uppercase tracking-widest">Verified Total</div>
              </div>
            </div>

            <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
              <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                  <span class="w-10 h-[1px] bg-indigo-100"></span>
                  👥 Active Resident Management
              </h3>
              
              <div class="flex bg-gray-100 p-1 rounded-none border border-gray-200">
              <div class="flex bg-gray-100 p-1 rounded-none border border-gray-200">
                <button (click)="residentFilter = 'all'; currentPage = 1" 
                        class="px-4 py-2 text-[8px] font-bold uppercase tracking-widest transition-all"
                        [class]="residentFilter === 'all' ? 'bg-white text-primary shadow-sm' : 'text-gray-400 hover:text-gray-600'">All</button>
                <button (click)="residentFilter = 'kyc_pending'; currentPage = 1" 
                        class="px-4 py-2 text-[8px] font-bold uppercase tracking-widest transition-all"
                        [class]="residentFilter === 'kyc_pending' ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'">KYC Pending</button>
                <button (click)="residentFilter = 'payment_pending'; currentPage = 1" 
                        class="px-4 py-2 text-[8px] font-bold uppercase tracking-widest transition-all"
                        [class]="residentFilter === 'payment_pending' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'">Payment Pending</button>
              </div>
              </div>
            </div>
            
            <div class="bg-white border border-gray-100 shadow-sm overflow-hidden mb-20 animate-[fadeInUp_0.6s_ease-out_both] delay-[200ms]">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-gray-50/50 border-b border-gray-100">
                      <th class="px-6 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Room & Bed</th>
                      <th class="px-6 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Resident Name</th>
                      <th class="px-6 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 hidden sm:table-cell">Contact</th>
                       <th class="px-6 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 hidden md:table-cell">Joining Fee</th>
                       <th class="px-6 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Rent</th>
                       <th class="px-6 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 text-center">Payment</th>
                       <th class="px-6 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 hidden lg:table-cell">Last Updated</th>
                      <th class="px-6 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100/50">
                    <tr *ngFor="let res of getPaginatedResidents(allResidents$ | async)" 
                        class="hover:bg-indigo-50/20 transition-all duration-300 group cursor-pointer border-l-2 border-transparent hover:border-primary"
                        (click)="viewResidentDetails(res)">
                      <td class="px-6 py-4 font-bold text-gray-800 tracking-tight">
                        <div class="flex flex-col gap-1">
                            <span class="text-sm font-bold">{{res.roomNo}}</span>
                            <span class="text-[9px] text-gray-400 font-normal uppercase tracking-[2px] leading-relaxed">Bed {{res.number}}</span>
                        </div>
                      </td>
                      <td class="px-6 py-4 font-display">
                        <div class="flex flex-col gap-2 items-start">
                          <button class="text-gray-900 font-bold hover:text-primary p-0 text-left transition-colors cursor-pointer text-sm tracking-tight" 
                                  (click)="viewResidentDetails(res)">
                            {{res.residentName}}
                          </button>
                          <div class="flex flex-col gap-1.5">
                            <span *ngIf="res.address && res.addressProof" 
                                  class="text-[7px] w-fit bg-emerald-50 text-emerald-700 px-2 py-1 font-bold uppercase tracking-[2px] rounded-sm border border-emerald-100/50">KYC Verified</span>
                            <span *ngIf="!res.address || !res.addressProof" 
                                  class="text-[7px] w-fit bg-amber-50 text-amber-700 px-2 py-1 font-bold uppercase tracking-[2px] rounded-sm border border-amber-100/50">KYC Pending</span>
                            <span *ngIf="!isResidentPaymentPending(res)"
                                  class="text-[7px] w-fit bg-indigo-50 text-indigo-700 px-2 py-1 font-bold uppercase tracking-[2px] rounded-sm border border-indigo-100/50">Rent Paid</span>
                            <span *ngIf="isResidentPaymentPending(res)"
                                  class="text-[7px] w-fit bg-red-50 text-red-700 px-2 py-1 font-bold uppercase tracking-[2px] rounded-sm border border-red-100/50">Rent Overdue</span>
                          </div>
                        </div>
                      </td>
                      <td class="px-6 py-4 text-gray-700 font-bold text-sm tracking-tight">{{res.phone}}</td>
                      <td class="px-6 py-4 text-gray-800 font-bold text-sm">₹{{res.maintenancePrice || '0'}}</td>
                      <td class="px-6 py-4">
                         <div class="flex flex-col gap-1">
                           <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">₹</span>
                           <input type="number" 
                                   [(ngModel)]="res.monthlyRent" 
                                   (change)="updateRent(res.roomNo, res.id, res.monthlyRent)"
                                   (click)="$event.stopPropagation()"
                                   class="w-20 bg-gray-50/80 border border-gray-100 px-3 py-2 text-sm font-bold text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all rounded-lg">
                         </div>
                      </td>
                      <td class="px-6 py-4">
                        <div class="flex flex-col gap-3 items-center">
                            <button class="w-full px-4 py-2 rounded-xl text-[9px] font-bold uppercase tracking-[2px] transition-all cursor-pointer border shadow-sm flex items-center justify-center gap-2"
                                    [class]="!isResidentPaymentPending(res) ? 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100' : 'bg-red-50 text-red-700 border-red-100 hover:bg-red-100'"
                                    (click)="togglePayment(res); $event.stopPropagation()">
                                <span class="w-1.5 h-1.5 rounded-full" [class]="!isResidentPaymentPending(res) ? 'bg-emerald-500' : 'bg-red-500'"></span>
                                {{ isResidentPaymentPending(res) ? 'Pending' : 'Paid' }}
                            </button>
                            <button *ngIf="isResidentPaymentPending(res)" 
                                     class="flex items-center gap-2 px-3 py-1.5 text-gray-400 hover:text-primary transition-all bg-gray-50/50 hover:bg-white border border-gray-100 rounded-lg group/notif" 
                                     (click)="sendRentReminder(res); $event.stopPropagation()" 
                                     title="Send WhatsApp & Internal Reminder">
                              <span class="text-sm group-hover/notif:animate-bounce">🔔</span>
                              <span class="text-[8px] font-bold uppercase tracking-widest">Remind</span>
                            </button>
                            <button class="flex items-center gap-2 px-3 py-1.5 text-gray-400 hover:text-indigo-600 transition-all bg-gray-50/50 hover:bg-white border border-gray-100 rounded-lg group/msg" 
                                     (click)="initiateMessage(res); $event.stopPropagation()" 
                                     title="Send Custom Message">
                              <span class="text-sm group-msg:animate-pulse">💬</span>
                              <span class="text-[8px] font-bold uppercase tracking-widest">Message</span>
                            </button>
                        </div>
                      </td>
                      <td class="px-6 py-4">
                        <div class="flex flex-col gap-1">
                          <span class="text-[10px] font-bold uppercase tracking-widest text-gray-900">{{ (res.lastUpdated || res.updatedAt) | date:'mediumDate' }}</span>
                          <span class="text-[8px] text-gray-400 font-medium uppercase tracking-[2px]">{{ (res.lastUpdated || res.updatedAt) | date:'shortTime' }}</span>
                        </div>
                      </td>
                      <td class="px-6 py-4 text-right">
                        <div class="flex flex-col gap-2 px-1">
                          <button class="w-full py-2 bg-white text-gray-900 text-[9px] font-bold uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-all border border-gray-100 rounded-lg cursor-pointer shadow-sm active:scale-95" 
                                  (click)="viewResidentDetails(res); $event.stopPropagation()">View</button>
                          <button class="w-full py-2 bg-red-50 text-red-600 text-[9px] font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all border border-red-100 rounded-lg cursor-pointer shadow-sm active:scale-95" 
                                  (click)="vacateBed(res.roomNo, res.id); $event.stopPropagation()">Vacate</button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- Pagination Controls -->
              <div class="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between" *ngIf="(allResidents$ | async) as residents">
                <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Page {{currentPage}} of {{getTotalPages(residents)}}
                </div>
                <div class="flex gap-2">
                  <button (click)="prevPage(); $event.stopPropagation()" 
                          [disabled]="currentPage === 1"
                          class="px-4 py-2 bg-white text-gray-900 text-[9px] font-bold uppercase tracking-widest hover:bg-gray-100 transition-all border border-gray-100 rounded-lg cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">
                    Previous
                  </button>
                  <button (click)="nextPage(residents); $event.stopPropagation()" 
                          [disabled]="currentPage >= getTotalPages(residents)"
                          class="px-4 py-2 bg-white text-gray-900 text-[9px] font-bold uppercase tracking-widest hover:bg-gray-100 transition-all border border-gray-100 rounded-lg cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Resident Detail Modal (Admin Only) -->
          <div class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[2000] flex items-center justify-center p-4 md:p-8 animate-[fadeIn_0.3s_ease-out]" *ngIf="selectedResident" (click)="selectedResident = null">
            <div class="bg-white w-full max-w-[500px] shadow-2xl overflow-hidden relative animate-[fadeInUp_0.4s_ease-out] flex flex-col max-h-[95vh] sm:max-h-[90vh]" (click)="$event.stopPropagation()">
              
              <div class="overflow-y-auto custom-scrollbar flex-1">
                <div class="relative bg-gradient-to-b from-indigo-50 to-white p-10 text-center border-b border-gray-100">
                  <button (click)="selectedResident = null" class="absolute top-6 right-6 text-gray-400 hover:text-gray-800 transition-colors bg-transparent border-none cursor-pointer text-xl">✕</button>
                  
                  <div class="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100 flex items-center justify-center text-4xl">
                    <img [src]="getImageUrl(selectedResident.profilePic)" *ngIf="selectedResident.profilePic" class="w-full h-full object-cover">
                    <span *ngIf="!selectedResident.profilePic">👤</span>
                  </div>
                  <h4 class="font-display text-2xl font-semibold text-primary mb-2 tracking-tight">{{selectedResident.residentName}}</h4>
                  <p class="text-xs font-medium text-gray-400 uppercase tracking-[2px]">{{selectedResident.phone}}</p>
                  <div class="mt-4 flex flex-wrap justify-center gap-2">
                    <div class="px-4 py-1.5 bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-widest whitespace-nowrap">
                        Room {{selectedResident.roomNo}} (Bed {{selectedResident.number}})
                    </div>
                    <span *ngIf="selectedResident.profilePic && selectedResident.address && selectedResident.addressProof" 
                          class="text-[9px] bg-emerald-100 text-emerald-700 px-3 py-1.5 font-bold uppercase tracking-widest rounded-none shadow-sm">KYC Verified</span>
                    <span *ngIf="!selectedResident.profilePic || !selectedResident.address || !selectedResident.addressProof" 
                          class="text-[9px] bg-amber-100 text-amber-700 px-3 py-1.5 font-bold uppercase tracking-widest rounded-none shadow-sm">KYC Pending</span>
                  </div>
                </div>

                <div class="p-10 space-y-8">
                  <div>
                    <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Current Address</label>
                    <p class="text-gray-600 font-light leading-relaxed text-sm">{{selectedResident.address || 'Not provided'}}</p>
                  </div>
                  
                  <div *ngIf="!selectedResident.addressProof" class="bg-amber-50 border border-amber-100 p-6 text-center">
                    <span class="text-2xl block mb-2">📄</span>
                    <label class="block text-[9px] uppercase tracking-[2px] font-bold text-amber-600 mb-1">Identity Proof Pending</label>
                    <p class="text-[10px] text-amber-500 font-medium">Resident has not uploaded Aadhaar/KYC yet.</p>
                  </div>

                  <div *ngIf="selectedResident.addressProof">
                    <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Identity Proof (Aadhaar/KYC)</label>
                    <div class="relative group cursor-pointer border border-gray-100 p-1 bg-gray-50 overflow-hidden" (click)="viewFullId = !viewFullId">
                      <img [src]="getImageUrl(selectedResident.addressProof)" 
                           class="w-full h-auto transition-all duration-500"
                           [ngClass]="viewFullId ? 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[800px] z-[3000] shadow-[0_0_100px_rgba(0,0,0,0.5)] border-none rounded-none' : 'opacity-80 group-hover:opacity-100 group-hover:scale-110'">
                      <span class="absolute bottom-4 right-4 bg-gray-900/60 text-white text-[8px] font-bold uppercase tracking-widest px-3 py-1.5 backdrop-blur-md" *ngIf="!viewFullId">🔍 Click to view full document</span>
                    </div>
                  </div>

                  <div class="grid grid-cols-2 gap-8 pt-6 border-t border-gray-50">
                      <div>
                        <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Monthly Rent</label>
                        <p class="text-xl font-bold text-gray-800 tracking-tight">₹{{selectedResident.monthlyRent || selectedResident.price}}</p>
                      </div>
                      <div>
                        <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Maintenance Fee</label>
                        <p class="text-xl font-bold text-gray-800 tracking-tight">₹{{selectedResident.maintenancePrice}}</p>
                      </div>
                      <div class="col-span-2 bg-red-50 border border-red-100 p-5">
                        <label class="block text-[9px] uppercase tracking-[2px] font-bold text-red-500 mb-2">Pending Amount</label>
                        <p class="text-2xl font-bold text-red-600 tracking-tight">â‚¹{{ getResidentPendingAmount(selectedResident) }}</p>
                        <p class="mt-2 text-[10px] font-medium text-red-500">
                          {{ isResidentPaymentPending(selectedResident) ? 'Outstanding due across unpaid months.' : 'No pending payment right now.' }}
                        </p>
                      </div>
                      <div class="col-span-2">
                        <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Join Date</label>
                        <p class="text-xs font-bold text-gray-700 uppercase tracking-widest">{{ (selectedResident.joinDate || selectedResident.createdAt || 'Recently') | date:'mediumDate' }}</p>
                      </div>
                      <div class="col-span-2">
                        <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Last Profile Activity</label>
                        <p class="text-xs font-bold text-primary uppercase tracking-widest">{{ (selectedResident.lastUpdated || selectedResident.updatedAt || 'Recently') | date:'medium' }}</p>
                      </div>
                  </div>
                </div>
              </div>

              <div class="bg-gray-50 p-8 flex justify-end shrink-0 border-t border-gray-100">
                <button class="px-8 py-4 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-black transition-all cursor-pointer shadow-lg shadow-gray-200" 
                        (click)="selectedResident = null">Close Profile</button>
              </div>
            </div>
          </div>

          <!-- Food Menu Tab -->
          <div *ngIf="activeTab === 'food'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 px-1">
              <div>
                <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                  <span class="w-10 h-[1px] bg-emerald-100"></span>
                  🍱 Weekly Food Menu Management
                </h3>
              </div>
              <button (click)="shareTodayMenu()" class="px-8 py-4 bg-[#128c7e] text-white text-[10px] font-bold uppercase tracking-[2px] transition-all hover:bg-[#075e54] shadow-xl shadow-emerald-100/50 cursor-pointer">
                Share Today's Menu 📱
              </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              <div class="bg-white border border-gray-100 p-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 group relative overflow-hidden" *ngFor="let dayItem of weeklyMenu$ | async">
                <div class="absolute top-0 left-0 w-full h-[3px] bg-emerald-50 group-hover:bg-emerald-500 transition-colors origin-left"></div>
                <h4 class="font-display text-xl font-bold text-gray-800 mb-8 pb-4 border-b border-gray-50 uppercase tracking-widest">{{dayItem.day}}</h4>
                
                <div class="space-y-6">
                  <div class="space-y-2">
                    <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Breakfast</label>
                    <input type="text" [(ngModel)]="dayItem.breakfast" (change)="updateMenu(dayItem)"
                           class="w-full bg-gray-50/50 border border-transparent focus:border-emerald-200 focus:bg-white focus:outline-none px-4 py-3 text-sm font-medium transition-all">
                  </div>
                  <div class="space-y-2">
                    <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Lunch</label>
                    <input type="text" [(ngModel)]="dayItem.lunch" (change)="updateMenu(dayItem)"
                           class="w-full bg-gray-50/50 border border-transparent focus:border-emerald-200 focus:bg-white focus:outline-none px-4 py-3 text-sm font-medium transition-all">
                  </div>
                  <div class="space-y-2">
                    <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Dinner</label>
                    <input type="text" [(ngModel)]="dayItem.dinner" (change)="updateMenu(dayItem)"
                           class="w-full bg-gray-50/50 border border-transparent focus:border-emerald-200 focus:bg-white focus:outline-none px-4 py-3 text-sm font-medium transition-all">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Room Template Management Tab -->
          <div *ngIf="activeTab === 'rooms'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 px-1">
              <div>
                <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                  <span class="w-10 h-[1px] bg-indigo-100"></span>
                  🏠 Room Type Management
                </h3>
              </div>
              <button (click)="showAddRoomForm = !showAddRoomForm" 
                      class="px-8 py-4 text-[10px] font-bold uppercase tracking-[2px] transition-all shadow-xl cursor-pointer"
                      [class]="showAddRoomForm ? 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-100' : 'bg-primary text-white hover:bg-indigo-700 shadow-indigo-100/50'">
                {{ showAddRoomForm ? 'Cancel' : '+ Add New Room' }}
              </button>
            </div>

            <div class="bg-white border-2 border-indigo-100 p-10 mb-16 relative overflow-hidden shadow-2xl shadow-indigo-100/20 animate-[fadeInDown_0.4s_ease-out]" *ngIf="showAddRoomForm">
              <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>
              <h4 class="font-display text-2xl font-semibold text-gray-800 mb-8 tracking-tight">Add New Room Type</h4>
              
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Room ID (e.g., R101)</label>
                  <input type="text" [(ngModel)]="newRoom.id" placeholder="R101" 
                         class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Room Type</label>
                  <select [(ngModel)]="newRoom.type" 
                          class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                    <option value="Single">Single</option>
                    <option value="2-Sharing">2-Sharing</option>
                    <option value="3-Sharing">3-Sharing</option>
                    <option value="4-Sharing">4-Sharing</option>
                  </select>
                </div>
                <div class="space-y-2">
                   <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Price (₹/month)</label>
                   <input type="number" [(ngModel)]="newRoom.price" 
                          class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
                <div class="space-y-2">
                   <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Number of Beds</label>
                   <input type="number" [(ngModel)]="newRoom.numBeds" 
                          class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
                <div class="space-y-2">
                   <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Icon (Emoji)</label>
                   <input type="text" [(ngModel)]="newRoom.image" 
                          class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
              </div>

              <div class="mt-8 space-y-4">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Room Features</label>
                <div class="flex flex-wrap gap-4">
                  <label *ngFor="let feature of availableFeatures" class="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" [checked]="newRoom.features.includes(feature)" (change)="toggleFeature(newRoom, feature)"
                           class="w-5 h-5 border-2 border-indigo-100 rounded-none checked:bg-primary transition-all">
                    <span class="text-xs font-medium text-gray-500 group-hover:text-primary transition-colors uppercase tracking-widest">{{feature}}</span>
                  </label>
                </div>
              </div>

              <div class="mt-12 text-right">
                <button class="px-12 py-5 bg-primary text-white text-[10px] font-bold uppercase tracking-[3px] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100/50 cursor-pointer" 
                        (click)="addNewRoom()">Create Room Template</button>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              <div class="group relative bg-white border border-gray-100 p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2" *ngFor="let room of rooms$ | async">
                <button class="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors bg-transparent border-none cursor-pointer z-10" 
                        (click)="deleteRoomTemplate(room.id)" title="Delete Room">✕</button>
                
                <div class="flex items-center gap-6 mb-8 border-b border-gray-50 pb-6">
                  <div class="text-4xl group-hover:scale-110 transition-transform duration-500">{{room.image}}</div>
                  <div class="flex-1">
                    <h4 class="font-display text-xl font-bold text-gray-800 tracking-tight">Room {{room.id}}</h4>
                    <select [(ngModel)]="room.type" (change)="updateRoomTemplate(room)" 
                            class="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-transparent border-none p-0 cursor-pointer focus:outline-none">
                      <option value="Single">Single</option>
                      <option value="2-Sharing">2-Sharing</option>
                      <option value="3-Sharing">3-Sharing</option>
                      <option value="4-Sharing">4-Sharing</option>
                    </select>
                  </div>
                </div>
                
                <div class="space-y-8">
                  <div class="space-y-2">
                    <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Monthly Price</label>
                    <div class="relative">
                        <span class="absolute left-0 top-1/2 -translate-y-1/2 text-primary font-bold">₹</span>
                        <input type="number" [(ngModel)]="room.price" (change)="updateRoomTemplate(room)" 
                               class="w-full pl-4 bg-transparent border-none text-2xl font-bold text-primary tracking-tighter focus:outline-none">
                    </div>
                  </div>
                  
                  <div class="space-y-4">
                    <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Features</label>
                    <div class="flex flex-wrap gap-2">
                      <button *ngFor="let feature of availableFeatures" 
                              (click)="toggleFeature(room, feature); updateRoomTemplate(room)"
                              class="text-[8px] font-bold uppercase tracking-widest px-3 py-1.5 border transition-all"
                              [class]="room.features?.includes(feature) ? 'bg-primary text-white border-primary shadow-lg shadow-indigo-100' : 'bg-transparent text-gray-300 border-gray-100 hover:border-indigo-100 hover:text-indigo-400'">
                        {{feature}}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Complaints Tab -->
          <div *ngIf="activeTab === 'complaints'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 px-1">
              <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                <span class="w-10 h-[1px] bg-red-100"></span>
                🛠️ Resident Complaints & Maintenance
              </h3>
              <button *ngIf="!(isAdmin$ | async)" (click)="showComplaintForm = !showComplaintForm" 
                      class="px-8 py-4 bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-[2px] hover:bg-red-600 hover:text-white transition-all border border-red-100 italic">
                {{ showComplaintForm ? '✕ Close Form' : '+ File New Complaint' }}
              </button>
            </div>

            <div class="bg-white border-2 border-red-100 p-10 mb-16 relative overflow-hidden shadow-2xl shadow-red-100/20" *ngIf="!(isAdmin$ | async) && showComplaintForm">
              <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-amber-400"></div>
              <h4 class="font-display text-2xl font-semibold text-gray-800 mb-8 tracking-tight">Report an Issue</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Category</label>
                  <select [(ngModel)]="newComplaint.category"
                          class="w-full bg-gray-50 border border-transparent focus:border-red-300 focus:bg-white focus:outline-none px-4 py-4 text-sm font-semibold transition-all">
                    <option value="Electricity">Electricity</option>
                    <option value="Water">Water</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Furniture">Furniture</option>
                    <option value="WiFi">WiFi</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div class="space-y-2 mb-10">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Description</label>
                  <textarea [(ngModel)]="newComplaint.description" placeholder="Describe the issue in detail..."
                            class="w-full bg-gray-50 border border-transparent focus:border-red-300 focus:bg-white focus:outline-none px-4 py-4 text-sm font-light leading-relaxed transition-all min-h-[120px]"></textarea>
              </div>
              <div class="text-right">
                <button (click)="submitComplaint()" class="px-12 py-5 bg-red-600 text-white text-[10px] font-bold uppercase tracking-[3px] hover:bg-red-700 transition-all shadow-xl shadow-red-100/50 cursor-pointer">
                    Submit Complaint
                </button>
              </div>
            </div>

            <div class="space-y-6">
              <h4 class="font-display text-xl font-bold text-gray-800 mb-8 px-1 uppercase tracking-widest text-gray-400">Recent Complaints</h4>
              <div class="bg-white border border-gray-100 p-8 flex flex-col md:flex-row items-center justify-between gap-6 transition-all hover:shadow-lg" *ngFor="let complaint of complaints$ | async">
                <div class="flex gap-8 items-center flex-1">
                  <div class="w-2 h-16 rounded-full" [class]="complaint.status === 'Pending' ? 'bg-red-400' : complaint.status === 'In Progress' ? 'bg-amber-400' : 'bg-emerald-400'"></div>
                  <div>
                    <div class="flex items-center gap-3 mb-1">
                      <span class="text-[8px] font-bold uppercase tracking-[2px] px-2 py-0.5 rounded-sm"
                            [class]="complaint.status === 'Pending' ? 'bg-red-50 text-red-500' : complaint.status === 'In Progress' ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'">
                          {{complaint.status}}
                      </span>
                      <span class="text-[8px] font-bold uppercase tracking-[2px] text-gray-400">#{{complaint.category}}</span>
                    </div>
                    <h5 class="text-lg font-bold text-gray-800 mb-1" *ngIf="isAdmin$ | async">{{complaint.residentName}}</h5>
                    <p class="text-sm text-gray-500 font-light mb-2">{{complaint.description}}</p>
                    <div class="mt-2 p-3 bg-gray-50 text-[10px] text-gray-600 italic" *ngIf="complaint.resolution">
                      Proposed Resolution: {{complaint.resolution}}
                    </div>
                    <ng-container *ngIf="getComplaintDate(complaint) as complaintDate; else noComplaintTime">
                      <small class="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{{complaintDate | date:'mediumDate'}} | {{complaintDate | date:'shortTime'}}</small>
                    </ng-container>
                    <ng-template #noComplaintTime>
                      <small class="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Time unavailable</small>
                    </ng-template>
                  </div>
                </div>
                
                <div class="flex flex-col gap-2 w-full md:w-auto" *ngIf="isAdmin$ | async">
                  <select #statusSelect (change)="updateComplaintStatus(complaint._id!, statusSelect.value)"
                          class="bg-gray-50 border border-gray-100 px-4 py-2 text-[10px] font-bold uppercase tracking-widest focus:outline-none">
                    <option [selected]="complaint.status === 'Pending'" value="Pending">Mark Pending</option>
                    <option [selected]="complaint.status === 'In Progress'" value="In Progress">Mark In Progress</option>
                    <option [selected]="complaint.status === 'Resolved'" value="Resolved">Mark Resolved</option>
                  </select>
                  <button (click)="resolveComplaintPrompt(complaint)" class="px-4 py-2 bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-widest hover:bg-emerald-600 transition-all">Resolve with Note</button>
                </div>
              </div>
              <div class="flex flex-col items-center justify-center py-20 bg-gray-50/30" *ngIf="(complaints$ | async)?.length === 0">
                <span class="text-4xl opacity-20 mb-4">🛠️</span>
                <p class="text-xs font-bold text-gray-300 uppercase tracking-widest">No complaints found</p>
              </div>
            </div>
          </div>

          <!-- Notice Board & Comms Tab -->
          <div *ngIf="activeTab === 'notices'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 px-1">
                <div>
                  <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                    <span class="w-10 h-[1px] bg-indigo-100"></span>
                    📢 Management Communications
                  </h3>
                </div>
            </div>
            
            <div class="bg-white border-2 border-indigo-100 p-10 mb-16 relative overflow-hidden shadow-2xl shadow-indigo-100/20">
              <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>
              <h4 class="font-display text-2xl font-semibold text-gray-800 mb-8 tracking-tight">Post New Notice</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Notice Title</label>
                  <input type="text" [(ngModel)]="newNotice.title" placeholder="e.g. Electricity Maintenance"
                         class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-4 text-sm font-semibold transition-all">
                </div>
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Priority Type</label>
                  <select [(ngModel)]="newNotice.type"
                          class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-4 text-sm font-semibold transition-all">
                    <option value="info">General Information</option>
                    <option value="warning">Important Alert</option>
                    <option value="success">Feature Update</option>
                  </select>
                </div>
              </div>
              <div class="space-y-2 mb-10">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Message Content</label>
                  <textarea [(ngModel)]="newNotice.content" placeholder="Type notice content here..."
                            class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-4 text-sm font-light leading-relaxed transition-all min-h-[120px]"></textarea>
              </div>
              <div class="flex flex-wrap gap-4 justify-end">
                <button (click)="postNotice()" class="px-8 py-4 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-[2px] hover:bg-gray-200 transition-all cursor-pointer">
                    Only Post Locally
                </button>
                <button (click)="shareNoticeOnWA(newNotice)" class="px-8 py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100/50 cursor-pointer">
                    Post & Broadcast on WhatsApp 📱
                </button>
                <button (click)="broadcastNotice()" class="px-8 py-4 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100/50 cursor-pointer">
                    Post & Broadcast to All 📢
                </button>
              </div>
            </div>

            <div class="space-y-6">
              <h4 class="font-display text-xl font-bold text-gray-800 mb-8 px-1 uppercase tracking-widest text-gray-400">Communication History</h4>
              <div class="bg-white border border-gray-100 p-8 flex items-center justify-between transition-all hover:shadow-lg" *ngFor="let notice of notices$ | async">
                <div class="flex gap-8 items-center">
                  <div class="w-2 h-12 rounded-full" [class]="notice.type === 'warning' ? 'bg-red-400' : notice.type === 'success' ? 'bg-emerald-400' : 'bg-indigo-400'"></div>
                  <div>
                    <span class="text-[8px] font-bold uppercase tracking-[2px] mb-1 block"
                          [class]="notice.type === 'warning' ? 'text-red-400' : notice.type === 'success' ? 'text-emerald-400' : 'text-indigo-400'">
                        {{notice.type}}
                    </span>
                    <h5 class="text-lg font-bold text-gray-800 mb-1">{{notice.title}}</h5>
                    <p class="text-sm text-gray-500 font-light mb-2 max-w-[600px]">{{notice.content}}</p>
                    <small class="text-[9px] text-gray-300 font-bold uppercase tracking-widest">{{notice.date | date:'mediumDate'}} | {{notice.date | date:'shortTime'}}</small>
                  </div>
                </div>
                <div class="flex gap-2">
                  <button (click)="shareNoticeOnWA(notice)" class="p-3 text-emerald-500 hover:bg-emerald-50 transition-all cursor-pointer rounded-none border border-emerald-50" title="Share on WhatsApp">📱</button>
                  <button (click)="deleteNotice(notice._id!)" class="p-3 text-red-400 hover:bg-red-50 transition-all cursor-pointer rounded-none border border-red-50" title="Delete">✕</button>
                </div>
              </div>
            </div>
          </div>

          <!-- QR & Bills Tab -->
          <div *ngIf="activeTab === 'qr-bills'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 px-1">
              <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                <span class="w-10 h-[1px] bg-indigo-100"></span>
                📱 Hostel Info QR Code
              </h3>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div class="bg-white border border-gray-100 p-10 shadow-sm">
                <h4 class="font-display text-xl font-bold text-gray-800 mb-6 uppercase tracking-widest">Print & Display QR</h4>
                <div class="bg-gray-50 p-8 flex items-center justify-center" *ngIf="foodMenuQR">
                  <img [src]="foodMenuQR" class="w-64 h-64">
                </div>
                <div class="bg-gray-50 p-8 flex items-center justify-center" *ngIf="!foodMenuQR">
                  <button (click)="loadQRCodes()" class="px-8 py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-indigo-700 transition-all cursor-pointer">
                    Generate QR Code
                  </button>
                </div>
                <p class="text-xs text-gray-400 mt-4 text-center">Scan to view Food Menu + Utility Bills (No Login Required)</p>
                <button *ngIf="foodMenuQR" (click)="downloadQR()" class="w-full mt-4 px-8 py-4 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-emerald-600 transition-all cursor-pointer">
                  📥 Download QR Code
                </button>
                <button *ngIf="foodMenuQR" (click)="regenerateQR()" class="w-full mt-2 px-8 py-4 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-amber-600 transition-all cursor-pointer">
                  🔄 Regenerate New QR (Old QR Still Works)
                </button>
              </div>
              <div class="bg-gradient-to-br from-indigo-50 to-purple-50 p-10 border border-indigo-100">
                <h4 class="font-display text-xl font-bold text-gray-800 mb-6 uppercase tracking-widest">📌 Instructions</h4>
                <ul class="space-y-4 text-sm text-gray-700">
                  <li class="flex items-start gap-3">
                    <span class="text-lg">1️⃣</span>
                    <span>Print this QR code and paste it on the hostel wall</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="text-lg">2️⃣</span>
                    <span>Residents can scan to view weekly food menu</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="text-lg">3️⃣</span>
                    <span>They can also see recent utility bills with dates</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="text-lg">4️⃣</span>
                    <span>No login required - completely public access</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="text-lg">5️⃣</span>
                    <span>Updates automatically when you change menu or upload bills</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="bg-white border border-gray-100 p-10 mb-12 shadow-sm">
              <h4 class="font-display text-xl font-bold text-gray-800 mb-8 uppercase tracking-widest">Upload New Bill</h4>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Bill Type</label>
                  <select [(ngModel)]="newBill.type" class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                    <option value="electricity">Electricity</option>
                    <option value="water">Water</option>
                    <option value="food_wastage">Food Wastage</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Amount</label>
                  <input type="number" [(ngModel)]="newBill.amount" class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Description</label>
                  <input type="text" [(ngModel)]="newBill.description" class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
              </div>
              <div class="space-y-2 mb-6">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Bill Image</label>
                <input type="file" (change)="uploadBillImage($event)" accept="image/*" class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm transition-all">
                <div *ngIf="newBill.image" class="mt-4 border border-gray-100 p-2">
                  <img [src]="getImageUrl(newBill.image)" class="w-full h-48 object-cover">
                  <p class="text-xs text-emerald-600 mt-2 text-center font-bold">✓ Image uploaded successfully</p>
                </div>
              </div>
              <button (click)="submitBill()" class="px-8 py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-indigo-700 transition-all shadow-xl cursor-pointer">Upload Bill</button>
            </div>

            <div class="space-y-6">
              <h4 class="font-display text-xl font-bold text-gray-800 mb-8 px-1 uppercase tracking-widest text-gray-400">Uploaded Bills</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div *ngFor="let bill of bills" class="bg-white border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-all">
                  <div class="flex justify-between items-start mb-4">
                    <span class="text-[9px] font-bold uppercase tracking-[2px] text-primary">{{bill.type}}</span>
                    <button (click)="deleteBill(bill._id)" class="text-red-400 hover:text-red-600 text-sm">✕</button>
                  </div>
                  <div *ngIf="bill.image" class="mb-4 border border-gray-100 overflow-hidden">
                    <img [src]="getImageUrl(bill.image)" class="w-full h-48 object-cover hover:scale-110 transition-transform cursor-pointer">
                  </div>
                  <div *ngIf="!bill.image" class="mb-4 bg-gray-50 h-48 flex items-center justify-center">
                    <span class="text-gray-300 text-4xl">📄</span>
                  </div>
                  <p class="text-sm font-bold text-gray-800 mb-2">₹{{bill.amount}}</p>
                  <p class="text-xs text-gray-500">{{bill.description}}</p>
                  <p class="text-[9px] text-gray-300 mt-2 uppercase tracking-widest">{{bill.date | date:'mediumDate'}}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Birthdays Tab -->
          <div *ngIf="activeTab === 'birthdays'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 px-1">
              <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                <span class="w-10 h-[1px] bg-pink-100"></span>
                🎂 Birthday Reminders
              </h3>
              <button (click)="broadcastBirthdayWishes()" class="px-8 py-4 bg-pink-500 text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-pink-600 transition-all cursor-pointer">
                🎉 Broadcast Birthday Wishes
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div class="bg-gradient-to-br from-pink-50 to-white p-8 border border-pink-100 shadow-sm">
                <h4 class="font-display text-xl font-bold text-gray-800 mb-6 uppercase tracking-widest">🎂 Today's Birthdays</h4>
                <div *ngIf="todayBirthdays.length === 0" class="text-center py-12">
                  <span class="text-4xl opacity-20">🎂</span>
                  <p class="text-xs text-gray-400 mt-4 uppercase tracking-widest">No birthdays today</p>
                </div>
                <div *ngFor="let b of todayBirthdays" class="bg-white p-6 mb-4 border border-pink-100 flex items-center gap-4">
                  <span class="text-3xl">🎉</span>
                  <div class="flex-1">
                    <h5 class="font-bold text-gray-800">{{b.name}}</h5>
                    <p class="text-xs text-gray-500">{{b.phone}}</p>
                  </div>
                  <button (click)="sendBirthdayWish(b)" class="px-4 py-2 bg-pink-500 text-white text-[9px] font-bold uppercase tracking-widest hover:bg-pink-600 transition-all cursor-pointer">
                    Send Wish
                  </button>
                </div>
              </div>

              <div class="bg-gradient-to-br from-blue-50 to-white p-8 border border-blue-100 shadow-sm">
                <h4 class="font-display text-xl font-bold text-gray-800 mb-6 uppercase tracking-widest">📅 Upcoming (7 Days)</h4>
                <div *ngIf="upcomingBirthdays.length === 0" class="text-center py-12">
                  <span class="text-4xl opacity-20">📅</span>
                  <p class="text-xs text-gray-400 mt-4 uppercase tracking-widest">No upcoming birthdays</p>
                </div>
                <div *ngFor="let b of upcomingBirthdays" class="bg-white p-6 mb-4 border border-blue-100">
                  <h5 class="font-bold text-gray-800">{{b.name}}</h5>
                  <p class="text-xs text-gray-500">{{b.phone}}</p>
                  <p class="text-[9px] text-blue-500 mt-2 uppercase tracking-widest">{{b.date | date:'MMM d'}}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Expenses Tab -->
          <div *ngIf="activeTab === 'expenses'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 px-1">
              <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                <span class="w-10 h-[1px] bg-amber-100"></span>
                💰 Expense Tracking
              </h3>
              <div class="w-full md:w-auto">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Report Month</label>
                <select [(ngModel)]="selectedExpenseMonth" (ngModelChange)="loadExpenses()"
                        class="w-full md:w-[240px] bg-white border border-gray-100 px-4 py-3 text-sm font-semibold focus:outline-none focus:border-primary/30">
                  <option *ngFor="let month of expenseMonthOptions" [value]="month.value">{{ month.label }}</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <div class="bg-white border border-gray-100 p-8 shadow-sm">
                <p class="text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">{{ getExpenseMonthLabel() }} Expenses</p>
                <h4 class="text-3xl font-bold text-red-500 tracking-tight">₹{{expenseReport.total}}</h4>
              </div>
              <div class="bg-white border border-gray-100 p-8 shadow-sm">
                <p class="text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">{{ getExpenseMonthLabel() }} Revenue</p>
                <h4 class="text-3xl font-bold text-emerald-500 tracking-tight">₹{{expenseRevenue}}</h4>
              </div>
              <div class="bg-white border border-gray-100 p-8 shadow-sm">
                <p class="text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">{{ getExpenseMonthLabel() }} Net Profit/Loss</p>
                <h4 class="text-3xl font-bold tracking-tight" [class]="expenseRevenue - expenseReport.total >= 0 ? 'text-emerald-500' : 'text-red-500'">
                  ₹{{expenseRevenue - expenseReport.total}}
                </h4>
              </div>
            </div>

            <div class="bg-white border border-gray-100 p-10 mb-12 shadow-sm">
              <h4 class="font-display text-xl font-bold text-gray-800 mb-8 uppercase tracking-widest">Add New Expense</h4>
              <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Category</label>
                  <input type="text" [(ngModel)]="newExpense.category" placeholder="e.g. Food, Electricity, Salary" class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Amount</label>
                  <input type="number" [(ngModel)]="newExpense.amount" class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
                <div class="space-y-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Expense Date</label>
                  <input type="date" [(ngModel)]="newExpense.date" class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
                <div class="space-y-2 md:col-span-2">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Description</label>
                  <input type="text" [(ngModel)]="newExpense.description" class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 text-sm font-semibold transition-all">
                </div>
              </div>
              <button (click)="submitExpense()" class="px-8 py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-indigo-700 transition-all shadow-xl cursor-pointer">Add Expense</button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div class="bg-white border border-gray-100 p-8 shadow-sm">
                <h4 class="font-display text-xl font-bold text-gray-800 mb-6 uppercase tracking-widest">{{ getExpenseMonthLabel() }} Breakdown</h4>
                <div *ngFor="let cat of expenseReport.byCategory" class="mb-4 pb-4 border-b border-gray-50 last:border-0">
                  <div class="flex justify-between items-center mb-2">
                    <span class="text-sm font-bold text-gray-700">{{cat.category}}</span>
                    <span class="text-sm font-bold text-gray-800">₹{{cat.total}}</span>
                  </div>
                  <div class="w-full h-2 bg-gray-50 overflow-hidden">
                    <div class="h-full bg-primary" [style.width.%]="(cat.total / expenseReport.total) * 100"></div>
                  </div>
                </div>
              </div>

              <div class="bg-white border border-gray-100 p-8 shadow-sm">
                <h4 class="font-display text-xl font-bold text-gray-800 mb-6 uppercase tracking-widest">{{ getExpenseMonthLabel() }} Expenses</h4>
                <div class="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar">
                  <div *ngFor="let exp of expenses" class="bg-gray-50 p-4 border border-gray-100 flex justify-between items-start">
                    <div class="flex-1">
                      <span class="text-[9px] font-bold uppercase tracking-[2px] text-primary">{{exp.category}}</span>
                      <p class="text-sm font-bold text-gray-800 mt-1">₹{{exp.amount}}</p>
                      <p class="text-xs text-gray-500 mt-1">{{exp.description}}</p>
                      <p class="text-[9px] text-gray-300 mt-2 uppercase tracking-widest">{{exp.date | date:'mediumDate'}}</p>
                    </div>
                    <button (click)="deleteExpense(exp._id)" class="text-red-400 hover:text-red-600 text-sm">✕</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Analytics Tab -->
          <div *ngIf="activeTab === 'analytics'" class="animate-[fadeInUp_0.5s_ease-out]">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 px-1">
              <h3 class="font-display text-2xl font-semibold text-gray-800 tracking-tight flex items-center gap-4">
                <span class="w-10 h-[1px] bg-indigo-100"></span>
                📊 Admin Insights & Automation
              </h3>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16" *ngIf="allResidents$ | async as residents">
              <div class="bg-white border border-gray-100 p-8 shadow-sm">
                <p class="text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Total Monthly Revenue</p>
                <h4 class="text-3xl font-bold text-gray-800 tracking-tight">₹{{calculateRevenue(residents)}}</h4>
                <div class="mt-4 w-full h-1 bg-gray-50 overflow-hidden">
                  <div class="h-full bg-emerald-400" [style.width]="'75%'"></div>
                </div>
              </div>
              <div class="bg-white border border-gray-100 p-8 shadow-sm">
                <p class="text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Pending Payments</p>
                <h4 class="text-3xl font-bold text-amber-500 tracking-tight">{{getPaymentPendingCount(residents)}}</h4>
                <p class="text-[8px] text-gray-300 mt-2 uppercase font-bold tracking-widest">Residents to followup</p>
              </div>
              <div class="bg-white border border-gray-100 p-8 shadow-sm">
                <p class="text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">KYC Missing</p>
                <h4 class="text-3xl font-bold text-red-500 tracking-tight">{{getKYCPendingCount(residents)}}</h4>
                <p class="text-[8px] text-gray-300 mt-2 uppercase font-bold tracking-widest">Profiles incomplete</p>
              </div>
              <div class="bg-white border border-gray-100 p-8 shadow-sm" *ngIf="rooms$ | async as rooms">
                <p class="text-[9px] uppercase tracking-[2px] font-bold text-gray-400 mb-2">Occupancy Rate</p>
                <h4 class="text-3xl font-bold text-indigo-500 tracking-tight">
                  {{getOccupancyRate(residents, rooms)}}%
                </h4>
                <p class="text-[8px] text-gray-300 mt-2 uppercase font-bold tracking-widest">{{residents.length}} / {{getTotalBeds(rooms)}} Beds</p>
              </div>
            </div>

            <div class="bg-gray-900 text-white p-12 relative overflow-hidden group">
              <div class="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                <div class="max-w-xl">
                  <h4 class="font-display text-3xl font-bold mb-4 tracking-tight">Monthly Rent Automation ⚡</h4>
                  <p class="text-gray-400 text-sm font-light leading-relaxed mb-8">
                    Automatically generate pending rent records for all active residents. This will update the "Balance Due" for each resident for the current month.
                  </p>
                  <button (click)="generateBills()" class="px-10 py-5 bg-white text-gray-900 text-[10px] font-bold uppercase tracking-[3px] hover:bg-gray-100 transition-all shadow-xl">
                    Generate Monthly Bills Now
                  </button>
                </div>
                <div class="hidden md:block opacity-20">
                  <span class="text-[120px]">🧾</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="activeTab === 'overview'">
          <!-- Resident Action Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 pb-8 border-b border-gray-100">
            <div (click)="activeTab = 'complaints'" class="group bg-gradient-to-br from-red-50 to-white p-8 border border-red-100 hover:shadow-2xl hover:shadow-red-100/50 transition-all cursor-pointer relative overflow-hidden">
                <div class="absolute -right-4 -bottom-4 text-6xl opacity-10 group-hover:scale-125 transition-transform duration-500">Issue</div>
                <h4 class="font-display text-xl font-bold text-red-900 mb-2">Report an Issue</h4>
                <p class="text-xs text-red-700 font-light leading-relaxed mb-4">Plumbing, electricity, cleaning, or other maintenance requests.</p>
                <span class="text-[9px] font-bold uppercase tracking-[2px] text-red-500 underline underline-offset-4">Open Complaints Center -></span>
            </div>
            <div *ngIf="resident$ | async as res" class="group bg-gradient-to-br from-amber-50 to-white p-8 border border-amber-100 hover:shadow-2xl hover:shadow-amber-100/50 transition-all relative overflow-hidden">
              <div class="absolute -right-4 -bottom-4 text-6xl opacity-10 group-hover:scale-125 transition-transform duration-500">Due</div>
              <h4 class="font-display text-xl font-bold text-amber-900 mb-2">Payment Status</h4>
              <p class="text-xs text-amber-700 font-light leading-relaxed mb-4">{{ isResidentPaymentPending(res) ? 'You have unpaid monthly dues.' : 'All monthly dues are clear.' }}</p>
              <span class="inline-flex items-center px-4 py-2 text-[9px] font-bold uppercase tracking-[2px] border" [class]="isResidentPaymentPending(res) ? 'bg-red-50 text-red-700 border-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'">
                {{ isResidentPaymentPending(res) ? 'Pending' : 'Paid' }}
              </span>
            </div>
            <div *ngIf="resident$ | async as res" class="group bg-gradient-to-br from-indigo-50 to-white p-8 border border-indigo-100 hover:shadow-2xl hover:shadow-indigo-100/50 transition-all relative overflow-hidden">
              <div class="absolute -right-4 -bottom-4 text-6xl opacity-10 group-hover:scale-125 transition-transform duration-500">Amount</div>
              <h4 class="font-display text-xl font-bold text-indigo-900 mb-2">Total Pending Amount</h4>
              <p class="text-xs text-indigo-700 font-light leading-relaxed mb-2">Outstanding due across all unpaid months from your join date.</p>
              <p class="text-[10px] font-bold uppercase tracking-[2px] text-indigo-500 mb-4">Pending Months: {{ getResidentPendingMonths(res) }}</p>
              <span class="text-3xl font-bold text-indigo-700 tracking-tight">&#8377;{{ getResidentPendingAmount(res) }}</span>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">
            <!-- Urgent Alerts Section -->
            <div class="space-y-6" *ngIf="(residentAlerts$ | async)?.length">
              <h3 class="font-display text-xl font-bold text-gray-800 px-1 uppercase tracking-widest text-gray-400">Urgent Notifications</h3>
              <div class="bg-white border-l-4 p-8 shadow-sm animate-[fadeInLeft_0.4s_ease-out_both] flex items-start gap-6 relative overflow-hidden group" 
                   *ngFor="let alert of residentAlerts$ | async" 
                   [class]="alert.type === 'warning' ? 'border-red-400' : alert.type === 'success' ? 'border-emerald-400' : 'border-indigo-400'">
                <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
                    <span class="text-4xl text-gray-400">🔔</span>
                </div>
                <div class="flex-1">
                  <h4 class="font-bold text-gray-800 mb-2">{{alert.title}}</h4>
                  <p class="text-sm text-gray-500 font-light leading-relaxed">{{alert.content}}</p>
                  <div class="mt-4 flex items-center gap-4">
                      <span class="text-[9px] font-bold uppercase tracking-widest text-gray-300">{{alert.date | date:'mediumDate'}}</span>
                      <span class="w-1 h-1 bg-gray-100 rounded-full"></span>
                      <span class="text-[9px] font-bold uppercase tracking-widest text-gray-300">{{alert.date | date:'shortTime'}}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-16 items-start">
            <!-- Payment Card -->
            <div class="lg:col-span-2 bg-white border border-gray-100 shadow-2xl shadow-indigo-100/30 p-10 md:p-12 relative overflow-hidden group animate-[fadeInUp_0.6s_ease-out_both]">
              <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-primary"></div>
              
              <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
                <div>
                  <h3 class="font-display text-3xl font-semibold text-gray-800 tracking-tight">Financial Overview</h3>
                  <div class="flex gap-4 items-center">
                    <p class="text-xs font-medium text-gray-400 uppercase tracking-[2px] mt-2">Rent & Maintenance Tracking</p>
                    <button (click)="activeTab = 'complaints'" class="text-[9px] font-bold text-red-400 uppercase tracking-widest hover:text-red-600 transition-colors mt-2 underline underline-offset-4">Report Issue 🛠️</button>
                  </div>
                </div>
                <div class="bg-red-50 px-8 py-4 border border-red-100 animate-pulse">
                  <label class="block text-[9px] uppercase tracking-[2px] font-bold text-red-400 mb-1">Current Balance Due</label>
                  <span class="text-3xl font-bold text-red-600 tracking-tight">₹{{ balance$ | async }}</span>
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div class="space-y-8">
                      <div class="space-y-4">
                          <label class="block text-[10px] uppercase tracking-[3px] font-bold text-gray-400">Make a Payment</label>
                          <div class="relative group">
                              <span class="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 font-bold transition-colors group-focus-within:text-primary">₹</span>
                              <input type="number" [(ngModel)]="paymentAmount" placeholder="Enter amount..."
                                     class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-12 pr-6 py-5 text-xl font-bold tracking-tight transition-all">
                          </div>
                      </div>
                      <button (click)="makePayment()" [disabled]="isProcessing"
                              class="w-full py-5 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[3px] hover:bg-black transition-all shadow-xl shadow-gray-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                        {{ isProcessing ? 'Processing Transaction...' : 'Confirm & Pay Now' }}
                      </button>
                      <p class="text-[9px] text-gray-400 text-center uppercase tracking-widest font-bold">Secure Bank Encryption Active 🔒</p>
                  </div>

                  <div class="space-y-8" *ngIf="resident$ | async as res">
                      <label class="block text-[10px] uppercase tracking-[3px] font-bold text-gray-400">Payment History</label>
                      <div class="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                        <div *ngFor="let record of res.paymentHistory" 
                             class="bg-gray-50/50 border border-transparent hover:border-indigo-100 hover:bg-white p-5 flex items-center justify-between transition-all group">
                          <div class="flex items-center gap-4">
                              <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm" 
                                   [class]="record.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'">
                                  {{ record.status === 'Paid' ? '✓' : '!' }}
                              </div>
                              <div>
                                  <span class="block text-[10px] font-bold uppercase tracking-widest text-gray-400">Monthly Cycle</span>
                                  <span class="font-bold text-gray-800 tracking-tight">₹{{record.amount}}</span>
                              </div>
                          </div>
                          <span class="text-[9px] font-bold uppercase tracking-[2px] px-3 py-1 bg-white border transition-colors shadow-sm"
                                [class]="record.status === 'Paid' ? 'text-emerald-500 border-emerald-100' : 'text-amber-500 border-amber-100'">
                            {{record.status}}
                          </span>
                        </div>
                      </div>
                  </div>
              </div>
            </div>

            <!-- Messages & Notifications -->
            <div class="bg-white border border-gray-100 shadow-sm p-10 flex flex-col h-full animate-[fadeInUp_0.8s_ease-out_both] delay-[200ms]">
              <div class="flex items-center gap-4 mb-10 border-b border-gray-50 pb-6">
                  <span class="text-2xl">📢</span>
                  <h3 class="font-display text-xl font-bold text-gray-800 tracking-tight">Hostel Bulletin</h3>
              </div>
              
              <div class="flex-1 space-y-6 overflow-y-auto pr-2 custom-scrollbar mb-10 min-h-[400px]">
                <div class="p-6 border-l-2 bg-gray-50/50 relative group transition-all hover:bg-white hover:shadow-md" 
                     *ngFor="let notice of notices$ | async" 
                     [class]="notice.type === 'warning' ? 'border-red-400 bg-red-50/20' : notice.type === 'success' ? 'border-emerald-400' : 'border-indigo-100'">
                  <span class="text-[8px] font-bold uppercase tracking-[2px] block mb-2"
                        [class]="notice.type === 'warning' ? 'text-red-500' : notice.type === 'success' ? 'text-emerald-500' : 'text-indigo-400'">
                      {{notice.type}}
                  </span>
                  <h4 class="font-bold text-gray-800 mb-2">{{notice.title}}</h4>
                  <p class="text-xs text-gray-500 font-light leading-relaxed line-clamp-3 hover:line-clamp-none transition-all">{{notice.content}}</p>
                  <div class="mt-4 flex items-center justify-between">
                      <span class="text-[9px] text-gray-300 font-bold uppercase tracking-widest leading-none">{{notice.date | date:'shortDate'}}</span>
                  </div>
                </div>
                <div class="flex flex-col items-center justify-center h-48 text-center" *ngIf="(notices$ | async)?.length === 0">
                  <span class="text-4xl opacity-20 mb-4">📭</span>
                  <p class="text-xs font-bold text-gray-300 uppercase tracking-widest">No active notices</p>
                </div>
              </div>

              <div class="pt-8 border-t border-gray-50">
                <h4 class="text-[10px] font-bold uppercase tracking-[3px] text-gray-400 mb-6">Message Management</h4>
                <textarea [(ngModel)]="messageText" placeholder="State your concern to the warden..."
                          class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none p-5 text-sm font-light leading-relaxed transition-all min-h-[120px] mb-4"></textarea>
                <button (click)="sendMessage()"
                        class="w-full py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100/30 cursor-pointer">
                  Dispatch Private Message
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Direct Message Modal -->
        <div class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[2000] flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease-out]" *ngIf="selectedResidentForMsg" (click)="selectedResidentForMsg = null">
          <div class="bg-white w-full max-w-[450px] shadow-2xl relative animate-[fadeInUp_0.4s_ease-out] flex flex-col max-h-[95vh] sm:max-h-[90vh]" (click)="$event.stopPropagation()">
            <div class="p-8 border-b border-gray-100 shrink-0">
              <div class="flex justify-between items-center">
                <h4 class="font-display text-xl font-bold text-gray-900 tracking-tight">Direct Message</h4>
                <button (click)="selectedResidentForMsg = null" class="text-gray-400 hover:text-gray-800 transition-colors bg-transparent border-none cursor-pointer">✕</button>
              </div>
            </div>
            <div class="p-8 overflow-y-auto custom-scrollbar flex-1">
              <div class="flex items-center gap-4 p-4 bg-indigo-50 border border-indigo-100 mb-8 rounded-none">
                <div class="w-10 h-10 rounded-full bg-indigo-200 flex items-center justify-center text-lg">👤</div>
                <div>
                  <p class="text-[10px] font-bold uppercase tracking-widest text-indigo-400">To Resident</p>
                  <p class="text-xs font-bold text-indigo-900 font-display uppercase tracking-wider">{{selectedResidentForMsg.residentName}}</p>
                </div>
              </div>
              <div class="space-y-4">
                <label class="block text-[9px] uppercase tracking-[2px] font-bold text-gray-400">Message Content</label>
                <textarea [(ngModel)]="customMsgContent" placeholder="Enter your custom message here..."
                          class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-6 text-sm font-light leading-relaxed transition-all min-h-[150px] rounded-none"></textarea>
              </div>
              <div class="mt-8">
                <button (click)="sendCustomMessage()" 
                        [disabled]="!customMsgContent"
                        class="w-full py-4 bg-primary text-white text-[10px] font-bold uppercase tracking-[2px] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100/50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    Send Message 📢
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Toast Notification -->
        <div *ngIf="toastMessage" 
             class="fixed bottom-4 left-4 right-4 md:bottom-12 md:left-auto md:right-12 bg-gray-900 text-white px-8 py-4 text-[10px] font-bold uppercase tracking-[3px] shadow-2xl animate-[fadeInUp_0.3s_ease-out] z-[3000] text-center md:text-left">
          {{toastMessage}}
        </div>
    </section>
  `,
  styles: [
    `
      .custom-scrollbar::-webkit-scrollbar {
        width: 4px;
      }
      .custom-scrollbar::-webkit-scrollbar-track {
        background: transparent;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: #e2e8f0;
        border-radius: 10px;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: #cbd5e0;
      }
    `,
  ],
})
export class DashboardComponent {
  getImageUrl(path: string): string {
    if (!path) return '';
    if (path.startsWith('data:')) return path;
    const serverUrl =
      window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
    return serverUrl + path;
  }
  balance$: Observable<number>;
  transactions$: Observable<Transaction[]>;
  resident$: Observable<any>;
  isAdmin$: Observable<boolean>;
  allResidents$: Observable<any[]>;
  rooms$: Observable<any[]>;
  notices$: Observable<Notice[]>;
  weeklyMenu$: Observable<DailyMenu[]>;
  residentAlerts$: Observable<Alert[]>;
  complaints$: Observable<Complaint[]>;
  currentResident: any = null;

  paymentAmount: number | null = null;
  isProcessing = false;
  messageText = '';
  toastMessage = '';

  selectedResident: any = null;
  viewFullId = false;
  lastUpdated = new Date();
  refreshTimer: any;

  // Pagination State
  currentPage = 1;
  pageSize = 10;

  getPaginatedResidents(residents: any[] | null): any[] {
    const filtered = this.getFilteredResidents(residents);
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return filtered.slice(startIndex, startIndex + this.pageSize);
  }

  getTotalPages(residents: any[] | null): number {
    const filtered = this.getFilteredResidents(residents);
    return Math.ceil(filtered.length / this.pageSize);
  }

  nextPage(residents: any[] | null) {
    if (this.currentPage < this.getTotalPages(residents)) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  isRefreshing = false;

  // UI State
  private _activeTab:
    | 'residents'
    | 'rooms'
    | 'food'
    | 'notices'
    | 'complaints'
    | 'analytics'
    | 'overview'
    | 'qr-bills'
    | 'birthdays'
    | 'expenses' = 'residents';

  get activeTab() {
    return this._activeTab;
  }

  set activeTab(
    value:
      | 'residents'
      | 'rooms'
      | 'food'
      | 'notices'
      | 'complaints'
      | 'analytics'
      | 'overview'
      | 'qr-bills'
      | 'birthdays'
      | 'expenses',
  ) {
    this._activeTab = value;
    if (value === 'analytics') {
      this.refreshAnalyticsData();
    } else if (value === 'qr-bills') {
      this.loadQRCodes();
      this.loadBills();
    } else if (value === 'birthdays') {
      this.loadBirthdays();
    } else if (value === 'expenses') {
      this.loadExpenses();
    }
  }
  residentFilter: 'all' | 'kyc_pending' | 'payment_pending' = 'all';

  // Complaint Management
  showComplaintForm = true;
  newComplaint: any = {
    category: 'Electricity',
    description: '',
  };

  // Room Management
  showAddRoomForm = false;
  availableFeatures = [
    'AC',
    'TV',
    'WiFi',
    'Geyser',
    'Attached Bath',
    'Personal Locker',
    'Study Desk',
    'Fridge',
  ];
  newRoom: any = {
    id: '',
    type: '4-Sharing',
    price: 7500,
    image: '👥',
    features: [],
    numBeds: 4,
  };

  // Notice Management
  newNotice: Partial<Notice> = {
    title: '',
    content: '',
    type: 'info',
  };

  // Messaging State
  selectedResidentForMsg: any = null;
  customMsgContent: string = '';

  // QR & Bills State
  foodMenuQR: string = '';
  billsQR: string = '';
  bills: any[] = [];
  newBill: any = { type: 'electricity', amount: 0, description: '', image: '' };

  // Birthday State
  todayBirthdays: any[] = [];
  upcomingBirthdays: any[] = [];

  // Expense State
  expenses: any[] = [];
  expenseReport: any = { total: 0, byCategory: [] };
  expenseRevenue = 0;
  latestResidents: any[] = [];
  selectedExpenseMonth = this.getLocalMonthValue();
  expenseMonthOptions = this.buildExpenseMonthOptions();
  newExpense: any = {
    category: '',
    amount: 0,
    description: '',
    date: this.getLocalDateValue(),
  };

  constructor(
    private paymentService: PaymentService,
    private notificationService: NotificationService,
    private authService: AuthService,
    private bookingService: BookingService,
    private foodService: FoodService,
    private alertService: AlertService,
    private complaintService: ComplaintService,
    private apiService: ApiService,
  ) {
    this.balance$ = this.paymentService.balance$;
    this.transactions$ = this.paymentService.transactions$;
    this.resident$ = this.authService.resident$;
    this.isAdmin$ = this.authService.isAdmin$;
    this.allResidents$ = this.bookingService.allResidents$;
    this.rooms$ = this.bookingService.rooms$;
    this.notices$ = this.notificationService.notices$;
    this.weeklyMenu$ = this.foodService.menu$;
    this.residentAlerts$ = this.alertService.alerts$;
    this.complaints$ = this.complaintService.complaints$;

    this.resident$.subscribe((res) => {
      this.currentResident = res;
      if (res) {
        this.alertService.fetchResidentAlerts();
      }
    });

    this.allResidents$.subscribe((residents) => {
      this.latestResidents = Array.isArray(residents) ? residents : [];
      this.expenseRevenue = this.calculateExpenseMonthRevenueFromResidents(
        this.latestResidents,
      );
    });

    this.notificationService.notifications$.subscribe((n) => {
      // toastMessage is now handled by app-toast globally, but we keep this for local usage if needed
      // However, to keep it clean, we'll just log or remove it.
      // this.toastMessage = n.message;
      // setTimeout(() => this.toastMessage = '', 3000);
    });

    // Initial data fetch
    this.refreshData();

    // Auto-refresh every 30 seconds
    // this.refreshTimer = setInterval(() => {
    //   this.refreshData(true);
    // }, 30000);
  }

  ngOnInit() {
    this.authService.refreshResidentProfile();
    this.isAdmin$.subscribe((isAdmin) => {
      if (!isAdmin) {
        this.activeTab = 'overview';
      } else {
        this.activeTab = 'residents';
        // Fetch analytics data for admin
        this.refreshAnalyticsData();
      }
    });
  }

  refreshAnalyticsData() {
    console.log('Refreshing analytics data...');
    this.bookingService.refreshRooms();
    this.paymentService.fetchBalance();
  }

  ngOnDestroy() {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
    }
  }

  refreshData(isAuto = false) {
    if (!isAuto) this.isRefreshing = true;

    this.bookingService.refreshRooms();
    this.authService.refreshResidentProfile();
    this.alertService.fetchResidentAlerts();
    this.foodService.refreshMenu();
    this.paymentService.fetchBalance();
    this.complaintService.fetchComplaints().subscribe();
    this.lastUpdated = new Date();

    if (!isAuto) {
      setTimeout(() => (this.isRefreshing = false), 1000);
    }
  }

  makePayment() {
    if (!this.paymentAmount || this.paymentAmount <= 0) return;
    this.isProcessing = true;
    this.paymentService.makePayment(this.paymentAmount, 'Rent');
    setTimeout(() => {
      this.loadExpenses();
      this.isProcessing = false;
      this.paymentAmount = null;
    }, 1500);
  }

  sendMessage() {
    if (!this.messageText) return;
    this.notificationService.show(
      'Message sent to Warden successfully!',
      'info',
    );
    this.messageText = '';
  }

  getFilteredResidents(residents: any[] | null): any[] {
    if (!residents) return [];
    switch (this.residentFilter) {
      case 'kyc_pending':
        return residents.filter((res) => !res.address || !res.addressProof);
      case 'payment_pending':
        return residents.filter((res) => this.isResidentPaymentPending(res));
      default:
        return residents;
    }
  }

  viewResidentDetails(res: any) {
    this.selectedResident = res;
    this.viewFullId = false;

    // Fetch fresh details from the backend to ensure data is not stale
    if (res && res.phone) {
      this.authService.getResidentProfile(res.phone).subscribe({
        next: (freshProfile: any) => {
          // Merge fresh profile data with existing room/bed info
          this.selectedResident = {
            ...this.selectedResident,
            ...freshProfile,
            // Re-ensure these are correct since they come from the room list context
            roomNo: res.roomNo,
            number: res.number,
            residentName: freshProfile.name || res.residentName,
          };
        },
        error: (err) => {
          console.warn('Could not fetch fresh resident profile:', err);
        },
      });
    }
  }

  togglePayment(res: any) {
    // Current status is checked from history
    const isPaid = !this.isResidentPaymentPending(res);
    const newStatus = isPaid ? 'Pending' : 'Paid';

    this.bookingService.togglePaymentStatus(res.roomNo, res.id);
    this.notificationService.show(
      `Payment status updated to ${newStatus}`,
      'success',
    );
    setTimeout(() => {
      this.bookingService.refreshRooms();
      this.authService.refreshResidentProfile();
      this.paymentService.fetchBalance();
      this.loadExpenses();
    }, 300);

    if (newStatus === 'Paid') {
      const amount =
        this.getResidentPendingAmount(res) || res.monthlyRent || res.price || 0;

      // 1. Internal Alert
      this.alertService
        .sendAlert({
          phone: res.phone,
          title: 'Payment Confirmed',
          content: `Management has confirmed your payment of ₹${amount}. Thank you!`,
          type: 'success',
        })
        .subscribe();

      // 2. WhatsApp Receipt
      const text = `✅ *Payment Confirmation*\n\nHi *${res.residentName}*,\n\nManagement has confirmed your payment of *₹${amount}* as *Paid*.\n\n_Thank you for the prompt payment!_`;

      const phone = res.phone.replace(/[^0-9]/g, '');
      const waPhone = phone.startsWith('91') ? phone : `91${phone}`;
      window.open(
        `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`,
        '_blank',
      );
    }
  }

  updateRent(roomId: string, bedId: string, newRent: number) {
    this.bookingService.updateBedRent(roomId, bedId, newRent);
    this.notificationService.show('Monthly rent updated', 'success');
  }

  submitComplaint() {
    if (!this.newComplaint.description) return;
    this.complaintService
      .fileComplaint(this.newComplaint.category, this.newComplaint.description)
      .subscribe({
        next: () => {
          this.notificationService.show(
            'Complaint submitted successfully',
            'success',
          );
          this.newComplaint.description = '';
          this.showComplaintForm = false;
        },
        error: (err) => {
          this.notificationService.show(
            err?.error?.msg || 'Failed to submit complaint',
            'error',
          );
        },
      });
  }

  updateComplaintStatus(id: string, status: string) {
    this.complaintService.updateComplaintStatus(id, status).subscribe(() => {
      this.notificationService.show('Status updated', 'success');
    });
  }

  generateBills() {
    if (
      confirm(
        'Are you sure you want to generate monthly bills for all active residents? This will send WhatsApp notifications to all residents with pending payments.',
      )
    ) {
      this.isProcessing = true;
      this.paymentService.generateMonthlyBills().subscribe({
        next: (res: any) => {
          this.notificationService.show(
            res.msg || 'Bills generated successfully',
            'success',
          );

          // Send notifications to all residents with pending payments
          this.allResidents$
            .subscribe((residents) => {
              if (residents) {
                residents.forEach((resident) => {
                  if (this.isResidentPaymentPending(resident)) {
                    const amount =
                      this.getResidentPendingAmount(resident) ||
                      resident.monthlyRent ||
                      0;

                    // Internal alert
                    this.alertService
                      .sendAlert({
                        phone: resident.phone,
                        title: 'Monthly Rent Due',
                        content: `Your rent of ₹${amount} for this month is now due. Please pay at your earliest convenience.`,
                        type: 'warning',
                      })
                      .subscribe();

                    // WhatsApp notification
                    const text = `🏠 *Monthly Rent Notification*\n\nHi *${resident.residentName}*,\n\nYour rent of *₹${amount}* for this month is now *Pending*.\n\nPlease clear your payment at the earliest.\n\n_Hostel Management_`;
                    const phone = resident.phone.replace(/[^0-9]/g, '');
                    const waPhone = phone.startsWith('91')
                      ? phone
                      : `91${phone}`;
                    window.open(
                      `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`,
                      '_blank',
                    );
                  }
                });
              }
            })
            .unsubscribe();

          // Force refresh all data
          this.bookingService.refreshRooms();
          this.paymentService.fetchBalance();
          setTimeout(() => {
            this.refreshData();
            this.isProcessing = false;
          }, 500);
        },
        error: (err) => {
          console.error('Bill generation error:', err);
          this.notificationService.show(
            err?.error?.msg || 'Failed to generate bills',
            'error',
          );
          this.isProcessing = false;
        },
      });
    }
  }

  resolveComplaintPrompt(complaint: Complaint) {
    const resolution = prompt('Enter resolution details:');
    if (resolution) {
      this.complaintService
        .updateComplaintStatus(complaint._id!, 'Resolved', resolution)
        .subscribe(() => {
          this.notificationService.show('Complaint resolved', 'success');
        });
    }
  }

  getComplaintDate(complaint: Complaint): Date | null {
    const rawDate =
      complaint.createdAt ||
      complaint.updatedAt ||
      complaint.timestamp ||
      complaint.date;
    if (rawDate) {
      const parsed = new Date(rawDate);
      if (!isNaN(parsed.getTime())) return parsed;
    }

    if (complaint._id && complaint._id.length >= 8) {
      const epochSeconds = parseInt(complaint._id.substring(0, 8), 16);
      const fallback = new Date(epochSeconds * 1000);
      if (!isNaN(fallback.getTime())) return fallback;
    }

    return null;
  }

  vacateBed(roomId: string, bedId: string) {
    if (confirm('Are you sure you want to vacate this resident?')) {
      this.bookingService.vacateBed(roomId, bedId);
      this.authService.refreshResidentProfile();
      this.notificationService.show('Resident vacated successfully', 'success');
    }
  }

  getVacantBeds(rooms: Room[] | null): number {
    if (!rooms || rooms.length === 0) return 0;
    let vacant = 0;
    rooms.forEach((r) => {
      if (r.beds && Array.isArray(r.beds)) {
        r.beds.forEach((b) => {
          if (!b.isOccupied) vacant++;
        });
      }
    });
    return vacant;
  }

  getTotalBeds(rooms: Room[] | null): number {
    if (!rooms || rooms.length === 0) return 0;
    return rooms.reduce((sum, r) => sum + (r.beds?.length || 0), 0);
  }

  getOccupancyRate(residents: any[] | null, rooms: Room[] | null): number {
    const totalBeds = this.getTotalBeds(rooms);
    if (totalBeds === 0) return 0;
    const occupied = residents?.length || 0;
    return Math.round((occupied / totalBeds) * 100);
  }

  calculateRevenue(residents: any[] | null): number {
    if (!residents || residents.length === 0) return 0;
    return residents.reduce((sum, res) => {
      const rent = res.monthlyRent || res.monthlyPrice || res.price || 0;
      return sum + rent;
    }, 0);
  }

  getPaymentPendingCount(residents: any[] | null): number {
    if (!residents || residents.length === 0) return 0;
    return residents.filter((res) => this.isResidentPaymentPending(res)).length;
  }

  getKYCPendingCount(residents: any[] | null): number {
    if (!residents || residents.length === 0) return 0;
    return residents.filter(
      (res) => !res.address || !res.addressProof || !res.profilePic,
    ).length;
  }

  isResidentPaymentPending(resident: any): boolean {
    if (!resident) return false;
    if (!resident.paymentHistory || resident.paymentHistory.length === 0)
      return true;
    return resident.paymentHistory.some(
      (record: any) => record?.status !== 'Paid',
    );
  }

  getResidentPendingAmount(resident: any): number {
    if (!resident) return 0;
    if (!this.isResidentPaymentPending(resident)) return 0;
    if (!resident.paymentHistory || resident.paymentHistory.length === 0) {
      return (
        resident.monthlyRent || resident.monthlyPrice || resident.price || 0
      );
    }
    return resident.paymentHistory
      .filter((record: any) => record?.status !== 'Paid')
      .reduce((sum: number, record: any) => sum + (record?.amount || 0), 0);
  }

  getResidentPendingMonths(resident: any): number {
    if (!resident?.paymentHistory || resident.paymentHistory.length === 0) {
      return resident ? 1 : 0;
    }
    return resident.paymentHistory.filter(
      (record: any) => record?.status !== 'Paid',
    ).length;
  }

  // Room Management Methods
  toggleFeature(room: any, feature: string) {
    if (!room.features) room.features = [];
    const index = room.features.indexOf(feature);
    if (index > -1) {
      room.features.splice(index, 1);
    } else {
      room.features.push(feature);
    }
  }

  addNewRoom() {
    if (!this.newRoom.id || !this.newRoom.price) {
      this.notificationService.show('Please fill all required fields', 'error');
      return;
    }
    this.newRoom.beds = this.bookingService.generateBeds(
      this.newRoom.id,
      this.newRoom.numBeds,
    );
    this.bookingService.addRoom(this.newRoom);
    this.notificationService.show(
      `Room ${this.newRoom.id} added successfully`,
      'success',
    );
    this.newRoom = {
      id: '',
      type: '4-Sharing',
      price: 7500,
      image: '👥',
      features: [],
      numBeds: 4,
    };
    this.showAddRoomForm = false;
  }

  updateRoomTemplate(room: any) {
    this.bookingService.addRoom(room);
    this.notificationService.show('Room template updated', 'success');
  }

  deleteRoomTemplate(roomId: string) {
    if (confirm(`Are you sure you want to delete Room type ${roomId}?`)) {
      this.bookingService.deleteRoom(roomId);
      this.notificationService.show('Room deleted', 'info');
    }
  }

  // Notice & WhatsApp Methods
  postNotice() {
    if (!this.newNotice.title || !this.newNotice.content) {
      this.notificationService.show(
        'Please enter both title and content',
        'error',
      );
      return;
    }
    this.notificationService.addNotice(this.newNotice).subscribe(() => {
      this.notificationService.show('Notice posted successfully', 'success');
      this.notificationService.fetchNotices();
      this.newNotice = { title: '', content: '', type: 'info' };
    });
  }

  broadcastNotice() {
    if (!this.newNotice.title || !this.newNotice.content) {
      this.notificationService.show(
        'Please enter both title and content',
        'error',
      );
      return;
    }

    // 1. Post to notice board
    this.notificationService.addNotice(this.newNotice).subscribe(() => {
      // 2. Broadcast as internal alert
      this.alertService
        .broadcastAlert({
          title: '📢 ' + this.newNotice.title,
          content: this.newNotice.content,
          type: this.newNotice.type,
        })
        .subscribe(() => {
          this.notificationService.show(
            'Notice posted and broadcasted to all residents!',
            'success',
          );

          // 3. Open WhatsApp broadcast link
          const text = `📢 *HOSTEL NOTICE: ${this.newNotice.title}*\n\n${this.newNotice.content}\n\n_Sent from Hostel Portal_`;
          window.open(
            `https://wa.me/?text=${encodeURIComponent(text)}`,
            '_blank',
          );

          this.notificationService.fetchNotices();
          this.newNotice = { title: '', content: '', type: 'info' };
        });
    });
  }

  deleteNotice(id: string) {
    if (confirm('Are you sure you want to delete this notice?')) {
      this.notificationService.deleteNotice(id).subscribe(() => {
        this.notificationService.show('Notice removed', 'info');
        this.notificationService.fetchNotices();
      });
    }
  }

  shareNoticeOnWA(notice: any) {
    const text = `📢 *HOSTEL NOTICE: ${notice.title}*\n\n${notice.content}\n\n_Sent from Hostel Portal_`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    if (!notice._id) this.postNotice();
  }

  shareTodayMenu() {
    this.foodService.menu$
      .subscribe((menu) => {
        const days = [
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ];
        const today = days[new Date().getDay()];
        const todayMenu = menu.find((m) => m.day === today);

        if (todayMenu) {
          const text = `🍱 *Today's Food Menu (${today})*\n\n🍳 *Breakfast:* ${todayMenu.breakfast}\n🍲 *Lunch:* ${todayMenu.lunch}\n🌙 *Dinner:* ${todayMenu.dinner}\n\n_Enjoy your meal!_`;
          window.open(
            `https://wa.me/?text=${encodeURIComponent(text)}`,
            '_blank',
          );
        } else {
          this.notificationService.show("Today's menu not set yet", 'warning');
        }
      })
      .unsubscribe();
  }

  updateMenu(dayItem: DailyMenu) {
    this.foodService.updateDayMenu(dayItem);
    this.notificationService.show(`${dayItem.day} menu updated`, 'success');
  }

  sendRentReminder(res: any) {
    const amount =
      this.getResidentPendingAmount(res) || res.monthlyRent || res.price || 0;
    const text = `👋 *Hi ${res.residentName}!* \n\nThis is a friendly reminder from *Hostel Management*. Your rent of *₹${amount}* for the current month is currently marked as *Pending*.\n\nPlease clear the balance to avoid any late fees.\n\n_Thank you!_`;

    // 1. WhatsApp Link
    const phone = res.phone.replace(/[^0-9]/g, '');
    const waPhone = phone.startsWith('91') ? phone : `91${phone}`;
    window.open(
      `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`,
      '_blank',
    );

    // 2. Internal Alert
    this.alertService
      .sendAlert({
        phone: res.phone,
        title: 'Rent Payment Pending',
        content: `Your rent of ₹${amount} for this month is pending. Please clear it soon.`,
        type: 'warning',
      })
      .subscribe();

    this.notificationService.show(
      `Reminder (WhatsApp & Internal) sent to ${res.residentName}`,
      'success',
    );
  }

  initiateMessage(res: any) {
    this.selectedResidentForMsg = res;
    this.customMsgContent = '';
  }

  sendCustomMessage() {
    if (!this.selectedResidentForMsg || !this.customMsgContent) return;

    const res = this.selectedResidentForMsg;
    const msg = this.customMsgContent;

    // 1. Internal Alert
    this.alertService
      .sendAlert({
        phone: res.phone,
        title: 'Management Message',
        content: msg,
        type: 'info',
      })
      .subscribe();

    // 2. WhatsApp message
    const waText = `👋 *Message from Hostel Management*\n\nHi *${res.residentName}*,\n\n${msg}\n\n_Sent via Hostel Portal_`;
    const phone = res.phone.replace(/[^0-9]/g, '');
    const waPhone = phone.startsWith('91') ? phone : `91${phone}`;
    window.open(
      `https://wa.me/${waPhone}?text=${encodeURIComponent(waText)}`,
      '_blank',
    );

    this.notificationService.show(
      `Message (WhatsApp & Internal) sent to ${res.residentName}`,
      'success',
    );
    this.selectedResidentForMsg = null;
  }

  // QR & Bills Methods
  loadQRCodes() {
    this.apiService.get('qr/hostel-info').subscribe((res: any) => {
      this.foodMenuQR = res.qrCode;
      this.notificationService.show(
        'QR Code generated successfully!',
        'success',
      );
    });
  }

  regenerateQR() {
    if (
      confirm(
        'Generate new QR code? Your old QR will still work and show the same data.',
      )
    ) {
      this.loadQRCodes();
    }
  }

  downloadQR() {
    const link = document.createElement('a');
    link.href = this.foodMenuQR;
    link.download = 'hostel-info-qr-code.png';
    link.click();
    this.notificationService.show('QR Code downloaded!', 'success');
  }

  loadBills() {
    this.apiService.get('bills').subscribe((bills) => {
      this.bills = bills;
    });
  }

  async uploadBillImage(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    console.log('Uploading file:', file.name);
    this.bookingService.uploadFile(file).subscribe(
      (res: any) => {
        console.log('Upload response:', res);
        this.newBill.image = res.filePath || res.path;
        this.notificationService.show(
          'Image uploaded successfully!',
          'success',
        );
      },
      (error) => {
        console.error('Upload error:', error);
        this.notificationService.show('Image upload failed', 'error');
      },
    );
  }

  submitBill() {
    if (!this.newBill.type) return;
    console.log('Submitting bill:', this.newBill);
    this.apiService.post('bills', this.newBill).subscribe(
      (response) => {
        console.log('Bill submitted successfully:', response);
        this.notificationService.show('Bill uploaded successfully', 'success');
        this.loadBills();
        this.newBill = {
          type: 'electricity',
          amount: 0,
          description: '',
          image: '',
        };
      },
      (error) => {
        console.error('Bill submit error:', error);
        this.notificationService.show('Failed to upload bill', 'error');
      },
    );
  }

  deleteBill(id: string) {
    if (confirm('Delete this bill?')) {
      this.apiService.delete(`bills/${id}`).subscribe(() => {
        this.notificationService.show('Bill deleted', 'info');
        this.loadBills();
      });
    }
  }

  // Birthday Methods
  loadBirthdays() {
    this.apiService.get('birthdays/today').subscribe((res: any) => {
      this.todayBirthdays = res;
    });
    this.apiService.get('birthdays/upcoming').subscribe((res: any) => {
      this.upcomingBirthdays = res;
    });
  }

  sendBirthdayWish(resident: any) {
    const text = `🎉🎂 *Happy Birthday ${resident.name}!* 🎂🎉\n\nWishing you a wonderful day filled with joy and happiness!\n\n_From Hostel Management_`;
    const phone = resident.phone.replace(/[^0-9]/g, '');
    const waPhone = phone.startsWith('91') ? phone : `91${phone}`;
    window.open(
      `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`,
      '_blank',
    );

    this.alertService
      .sendAlert({
        phone: resident.phone,
        title: '🎉 Happy Birthday!',
        content:
          'Wishing you a wonderful birthday filled with joy and happiness!',
        type: 'success',
      })
      .subscribe();

    this.notificationService.show(
      `Birthday wish sent to ${resident.name}`,
      'success',
    );
  }

  broadcastBirthdayWishes() {
    this.apiService.post('birthdays/broadcast', {}).subscribe((res: any) => {
      this.notificationService.show(
        res.msg || 'Birthday wishes broadcasted',
        'success',
      );
      this.loadBirthdays();
    });
  }

  // Expense Methods
  buildExpenseMonthOptions(): Array<{ value: string; label: string }> {
    const options: Array<{ value: string; label: string }> = [];
    const today = new Date();

    for (let i = 0; i < 12; i++) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const label = date.toLocaleString('default', {
        month: 'long',
        year: 'numeric',
      });
      options.push({ value, label });
    }

    return options;
  }

  getLocalMonthValue(): string {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  }

  getLocalDateValue(): string {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }

  isExpenseInSelectedMonth(expense: any): boolean {
    if (!this.selectedExpenseMonth) return true;
    if (!expense?.date) return false;

    const date = new Date(expense.date);
    if (Number.isNaN(date.getTime())) return false;

    const expenseMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    return expenseMonth === this.selectedExpenseMonth;
  }

  filterExpensesForSelectedMonth(expenses: any[] | null | undefined): any[] {
    if (!Array.isArray(expenses)) return [];
    return expenses.filter((expense) => this.isExpenseInSelectedMonth(expense));
  }

  isDateInSelectedExpenseMonth(value: any): boolean {
    if (!this.selectedExpenseMonth || !value) return false;

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return false;

    const monthValue = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    return monthValue === this.selectedExpenseMonth;
  }

  calculateExpenseMonthRevenue(transactions: any[] | null | undefined): number {
    if (!Array.isArray(transactions)) return 0;

    return transactions.reduce((sum: number, txn: any) => {
      if (!this.isDateInSelectedExpenseMonth(txn?.date)) return sum;
      return sum + (Number(txn?.amount) || 0);
    }, 0);
  }

  getPaymentRecordMonthValue(record: any): string | null {
    if (record?.monthKey && /^\d{4}-\d{2}$/.test(String(record.monthKey))) {
      return String(record.monthKey);
    }

    if (record?.date) {
      const date = new Date(record.date);
      if (!Number.isNaN(date.getTime())) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      }
    }

    return null;
  }

  calculateExpenseMonthRevenueFromResidents(residents: any[] | null | undefined): number {
    if (!Array.isArray(residents)) return 0;

    return residents.reduce((sum: number, resident: any) => {
      const paidForMonth = new Map<string, number>();
      const history = Array.isArray(resident?.paymentHistory)
        ? resident.paymentHistory
        : [];

      history.forEach((record: any) => {
        const monthValue = this.getPaymentRecordMonthValue(record);
        if (!monthValue || monthValue !== this.selectedExpenseMonth) return;
        if (record?.status !== 'Paid') return;

        const amount = Number(record?.amount) || Number(resident?.monthlyRent) || Number(resident?.price) || 0;
        paidForMonth.set(monthValue, amount);
      });

      return sum + Array.from(paidForMonth.values()).reduce((residentSum, amount) => residentSum + amount, 0);
    }, 0);
  }

  buildExpenseReportFromList(expenses: any[]): { total: number; byCategory: Array<{ category: string; total: number }>; expenses: any[] } {
    const categoryMap = expenses.reduce((acc: Record<string, number>, expense: any) => {
      const category = expense?.category || 'Other';
      acc[category] = (acc[category] || 0) + (Number(expense?.amount) || 0);
      return acc;
    }, {});

    return {
      total: expenses.reduce((sum: number, expense: any) => sum + (Number(expense?.amount) || 0), 0),
      byCategory: Object.entries(categoryMap).map(([category, total]) => ({ category, total })),
      expenses,
    };
  }

  getExpenseMonthLabel(): string {
    if (!this.selectedExpenseMonth) return 'Selected Month';
    const [year, month] = this.selectedExpenseMonth.split('-').map(Number);
    if (!year || !month) return 'Selected Month';
    return new Date(year, month - 1, 1).toLocaleString('default', {
      month: 'long',
      year: 'numeric',
    });
  }

  loadExpenses() {
    const params = { month: this.selectedExpenseMonth };
    this.bookingService.refreshRooms();
    this.apiService.get('expenses', params).subscribe((res: any) => {
      this.expenses = this.filterExpensesForSelectedMonth(res);
    });
    this.apiService.get('expenses/report', params).subscribe((res: any) => {
      const filteredReportExpenses = this.filterExpensesForSelectedMonth(res?.expenses);
      this.expenseReport = {
        ...res,
        ...this.buildExpenseReportFromList(filteredReportExpenses),
      };
    });
    this.expenseRevenue = this.calculateExpenseMonthRevenueFromResidents(
      this.latestResidents,
    );
  }

  submitExpense() {
    if (!this.newExpense.amount) return;
    this.apiService.post('expenses', this.newExpense).subscribe(() => {
      this.notificationService.show('Expense added successfully', 'success');
      this.loadExpenses();
      this.newExpense = {
        category: '',
        amount: 0,
        description: '',
        date: this.getLocalDateValue(),
      };
    });
  }

  deleteExpense(id: string) {
    if (confirm('Delete this expense?')) {
      this.apiService.delete(`expenses/${id}`).subscribe(() => {
        this.notificationService.show('Expense deleted', 'info');
        this.loadExpenses();
      });
    }
  }
}
