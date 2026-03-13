import { Component } from '@angular/core';
import { BookingService, Room, Bed } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-booking',
  template: `
    <section class="min-h-[calc(100vh-5rem)] bg-gray-50 pb-8 sm:pb-12 md:pb-16 lg:pb-20 px-3 sm:px-4 md:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16 animate-[fadeInUp_0.6s_ease-out]">
          <h2 class="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Discover Your <span class="text-primary italic">Perfect Space</span>
          </h2>
          <p class="text-gray-500 font-light text-lg max-w-2xl mx-auto">
            Select from our range of premium sharing options designed for comfort and modern living.
          </p>
        </div>

        <!-- Admin Actions -->
        <div class="flex justify-end mb-8" *ngIf="isAdmin$ | async">
          <button (click)="showAddRoomModal = true"
                  class="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-emerald-100 transition-all flex items-center gap-2 group">
            <span class="group-hover:rotate-90 transition-transform">➕</span> 
            Add New Room
          </button>
        </div>

        <!-- Rooms Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div *ngFor="let room of rooms$ | async" 
               class="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
            
            <div class="flex items-center gap-6 mb-8">
              <div class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-primary/10 transition-colors">
                {{room.image}}
              </div>
              <div class="flex-1">
                <h3 class="font-bold text-gray-800 text-lg uppercase tracking-wider">{{room.type}} - {{room.id}}</h3>
                <p class="text-primary font-bold text-xl">₹{{room.price}}<span class="text-xs text-gray-400 font-normal ml-1">/ Month</span></p>
              </div>
              <button *ngIf="isAdmin$ | async" 
                      (click)="deleteRoom(room.id)" 
                      class="w-10 h-10 rounded-full hover:bg-red-50 text-red-400 flex items-center justify-center transition-colors">
                🗑️
              </button>
            </div>
            
            <!-- Features -->
            <div class="flex flex-wrap gap-2 mb-8">
              <span *ngFor="let feature of room.features" 
                    class="bg-gray-50 text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 py-1 rounded-full border border-gray-100">
                {{feature}}
              </span>
            </div>

            <!-- Beds Grid -->
            <div class="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
              <button *ngFor="let bed of room.beds" 
                      [disabled]="bed.isOccupied && !(isAdmin$ | async)"
                      (click)="selectBed(room, bed)"
                      class="relative aspect-square rounded-2xl p-2 flex flex-col items-center justify-center transition-all border-2"
                      [ngClass]="{
                        'bg-white': !bed.isOccupied,
                        'border-gray-100': !bed.isOccupied && selectedBed?.id !== bed.id,
                        'border-primary bg-primary/5': selectedBed?.id === bed.id,
                        'bg-gray-100 border-transparent cursor-not-allowed': bed.isOccupied,
                        'hover:border-primary hover:-translate-y-1': !bed.isOccupied
                      }">
                
                <span class="text-xl mb-1" [class.grayscale]="bed.isOccupied">{{bed.isOccupied && (isAdmin$ | async) ? '👤' : '🛏️'}}</span>
                <span class="text-[10px] font-bold tracking-tighter" [class.text-gray-400]="bed.isOccupied">{{bed.number}}</span>
                
                <!-- Resident Name/Status -->
                <div *ngIf="bed.isOccupied" 
                     class="absolute bottom-1 px-1 w-full text-center">
                  <p class="text-[7px] font-bold uppercase tracking-tighter text-gray-500 truncate px-1">
                    {{ (isAdmin$ | async) ? (bed.residentName || 'Occupied') : 'Occupied' }}
                  </p>
                </div>
                
                <div *ngIf="bed.isOccupied && (isAdmin$ | async)" 
                     class="absolute inset-0 bg-primary/80 opacity-0 hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
                  <span class="text-[8px] text-white font-bold uppercase tracking-widest">Manage</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Booking Modal -->
      <div class="fixed inset-0 z-[2000] flex items-center justify-center p-2 sm:p-4 bg-gray-900/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" *ngIf="showModal" (click)="closeModal()">
        <div class="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-md overflow-hidden shadow-2xl animate-[scaleIn_0.3s_ease-out] flex flex-col max-h-[95vh] sm:max-h-[90vh]" (click)="$event.stopPropagation()">
          <div class="bg-gray-50/50 p-6 sm:p-10 border-b border-gray-100 text-center shrink-0">
            <h3 class="font-display text-2xl font-bold text-gray-800 mb-2">Secure Your Space</h3>
            <p class="text-xs text-gray-400 font-bold uppercase tracking-[3px]">Resident Registration</p>
          </div>

          <div class="flex items-center justify-center gap-4 py-4 bg-primary/5 border-b border-primary/10 shrink-0" *ngIf="selectedRoom && selectedBed">
            <span class="text-[10px] font-bold uppercase tracking-[2px] text-primary">{{selectedRoom.type}}</span>
            <div class="w-1 h-1 rounded-full bg-primary/30"></div>
            <span class="text-[10px] font-bold uppercase tracking-[2px] text-primary">Bed {{selectedBed.number}}</span>
            <div class="w-1 h-1 rounded-full bg-primary/30"></div>
            <span class="text-[10px] font-bold uppercase tracking-[2px] text-primary font-display">₹{{customMonthlyRent}}</span>
          </div>
          
          <form class="p-6 sm:p-10 space-y-6 sm:space-y-8 overflow-y-auto custom-scrollbar flex-1">
            <!-- Profile Pic (Hidden for Admin) -->
            <div class="flex flex-col items-center" *ngIf="!(isAdmin$ | async)">
              <div class="relative group">
                <div class="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl bg-gray-100 flex items-center justify-center transition-all group-hover:scale-105">
                  <img [src]="getImageUrl(profilePicPreview)" *ngIf="profilePicPreview" class="w-full h-full object-cover" alt="Preview">
                  <span *ngIf="!profilePicPreview" class="text-3xl">👤</span>
                  <div *ngIf="isUploadingProfile" class="absolute inset-0 bg-white/80 flex items-center justify-center animate-pulse">
                    <span class="text-xl">⏳</span>
                  </div>
                </div>
                <label for="modalProfilePic" class="absolute bottom-0 right-0 w-8 h-8 bg-gray-900 border-2 border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-black transition-colors">
                  <span class="text-white text-xs">📸</span>
                </label>
                <input type="file" id="modalProfilePic" (change)="onFileSelected($event, 'profilePic')" hidden accept="image/*">
              </div>
              <p class="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-4">
                {{ isUploadingProfile ? 'Uploading Identity...' : 'Profile Photograph' }}
              </p>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-3">
                <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Full Name</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">👤</span>
                  <input type="text" [(ngModel)]="residentName" name="residentName" placeholder="Full Name"
                         class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-12 pr-4 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all">
                </div>
              </div>
              
              <div class="space-y-3">
                <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Phone</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">📱</span>
                  <input type="tel" [(ngModel)]="phone" name="phone" placeholder="Contact No"
                         class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-12 pr-4 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all">
                </div>
              </div>
            </div>

            <!-- Home Address (Hidden for Admin) -->
            <div class="space-y-3" *ngIf="!(isAdmin$ | async)">
              <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Home Address</label>
              <div class="relative">
                <span class="absolute left-4 top-5 text-gray-300">🏠</span>
                <textarea [(ngModel)]="address" name="address" placeholder="Residential Address" rows="3"
                          class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-12 pr-6 py-4 rounded-2xl text-sm font-light leading-relaxed transition-all"></textarea>
              </div>
            </div>

            <!-- Aadhaar Upload (Hidden for Admin) -->
            <div class="space-y-3" *ngIf="!(isAdmin$ | async)">
              <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Identity Document (Aadhaar)</label>
              <div class="relative group h-32 bg-gray-50 border-2 border-dashed border-gray-100 rounded-3xl flex items-center justify-center overflow-hidden hover:border-primary/30 transition-all cursor-pointer">
                <div class="text-center p-6" *ngIf="!addressProofPreview && !isUploadingID">
                  <span class="text-3xl block mb-2 opacity-20">📄</span>
                  <p class="text-[9px] font-bold uppercase tracking-widest text-gray-300">Tap to upload ID proof</p>
                </div>
                <div *ngIf="isUploadingID" class="bg-white/80 absolute inset-0 flex items-center justify-center animate-pulse">
                   <span class="text-[10px] font-bold uppercase tracking-widest text-primary">Encrypting & Uploading...</span>
                </div>
                <img *ngIf="addressProofPreview" [src]="getImageUrl(addressProofPreview)" class="w-full h-full object-cover">
                <input type="file" (change)="onFileSelected($event, 'addressProof')" accept="image/*" 
                       class="absolute inset-0 opacity-0 cursor-pointer z-10 font-[0]">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-3">
                <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Registration Fee</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 font-bold">₹</span>
                  <input type="number" [(ngModel)]="maintenancePrice" name="maintenancePrice" placeholder="0.00"
                         class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-10 pr-4 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all">
                </div>
              </div>

              <div class="space-y-3">
                <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Agreed Rent</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 font-bold font-display">₹</span>
                  <input type="number" [(ngModel)]="customMonthlyRent" name="customMonthlyRent" placeholder="0.00"
                         class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-10 pr-4 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all">
                </div>
              </div>
            </div>
            <div class="space-y-3">
              <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Join Date</label>
              <input type="date" [(ngModel)]="joinDate" name="joinDate"
                     class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all">
            </div>
          </form>

          <div class="p-6 sm:p-10 border-t border-gray-50 bg-gray-50/30 flex gap-4">
            <button (click)="closeModal()" class="flex-1 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 hover:text-gray-900 transition-colors">Abort</button>
            <button (click)="confirmBooking()" 
                    [disabled]="!residentName || !phone || !joinDate || maintenancePrice === null || customMonthlyRent === null || isUploadingProfile || isUploadingID || (!(isAdmin$ | async) && (!address || !addressProof || !profilePic))"
                    class="flex-[2] py-4 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[3px] rounded-2xl hover:bg-black transition-all shadow-xl shadow-gray-200 disabled:opacity-50">
              {{ (isUploadingProfile || isUploadingID) ? 'Finalizing Sync...' : 'Confirm Registration' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Admin Resident Management Modal -->
      <div class="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" *ngIf="showAdminManagerModal" (click)="$event.stopPropagation()">
        <div class="bg-white rounded-[40px] w-full max-w-lg overflow-hidden shadow-2xl animate-[scaleIn_0.3s_ease-out] flex flex-col max-h-[95vh] sm:max-h-[90vh]" (click)="$event.stopPropagation()">
          <div class="bg-gray-50/50 p-10 border-b border-gray-100 flex items-center justify-between shrink-0">
            <div>
              <h3 class="font-display text-2xl font-bold text-gray-800">Occupancy Manager</h3>
              <p class="text-[9px] font-bold uppercase tracking-[3px] text-primary mt-1">Admin Control Panel</p>
            </div>
            <span class="bg-primary/5 text-primary border border-primary/20 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
              Room {{selectedRoom?.id}} - Bed {{selectedBed?.number}}
            </span>
          </div>
          
          <div class="p-10 space-y-8 overflow-y-auto custom-scrollbar flex-1">
            <!-- Profile Preview -->
            <div class="flex items-center gap-6" *ngIf="selectedBed?.residentName">
                <div class="w-24 h-24 rounded-3xl overflow-hidden border-4 border-gray-50 shadow-lg flex-shrink-0">
                  <img [src]="getImageUrl(selectedBed?.profilePic!)" *ngIf="selectedBed?.profilePic" class="w-full h-full object-cover">
                  <div *ngIf="!selectedBed?.profilePic" class="w-full h-full bg-gray-100 flex items-center justify-center text-3xl">👤</div>
                </div>
                <div>
                  <h4 class="text-xl font-bold text-gray-800 mb-1">{{selectedBed?.residentName}}</h4>
                  <div class="flex items-center gap-3">
                    <p class="text-sm font-bold tracking-tight text-primary">{{selectedBed?.phone}}</p>
                    <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <p class="text-[9px] font-bold uppercase tracking-widest text-gray-400">Activity: {{ (selectedBed?.lastUpdated || 'Recently') | date:'mediumDate' }}</p>
                  </div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-6">
                    <div class="space-y-1">
                      <div class="flex items-center justify-between mb-1">
                        <label class="text-[8px] font-bold uppercase tracking-[2px] text-gray-400">Residential Identity</label>
                        <span *ngIf="selectedBed?.profilePic && selectedBed?.address && selectedBed?.addressProof" 
                              class="text-[7px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 font-bold uppercase tracking-wider rounded-sm">Verified KYC</span>
                        <span *ngIf="!selectedBed?.profilePic || !selectedBed?.address || !selectedBed?.addressProof" 
                              class="text-[7px] bg-amber-100 text-amber-700 px-1.5 py-0.5 font-bold uppercase tracking-wider rounded-sm">KYC Pending</span>
                      </div>
                      <p class="text-xs text-gray-600 font-light leading-relaxed">{{selectedBed?.address || 'Physical address not updated yet'}}</p>
                    </div>

                    <div class="space-y-4" *ngIf="!selectedBed?.addressProof">
                      <div class="bg-amber-50/50 border border-amber-100/50 p-4 rounded-xl text-center">
                        <span class="text-xl block mb-1">📄</span>
                        <p class="text-[9px] text-amber-600 font-bold uppercase tracking-widest">Aadhaar Document Pending</p>
                      </div>
                    </div>

                    <div class="space-y-4" *ngIf="selectedBed?.addressProof">
                      <label class="text-[8px] font-bold uppercase tracking-[2px] text-gray-400">KYC Document (Aadhaar/Identity)</label>
                      <div class="relative rounded-2xl border border-gray-100 p-2 bg-gray-50/50 cursor-pointer group" (click)="viewFullId = !viewFullId">
                        <img [src]="getImageUrl(selectedBed?.addressProof!)" 
                             class="w-full h-24 object-cover rounded-xl transition-all duration-500 group-hover:brightness-50"
                             [ngClass]="{
                               'fixed inset-12 z-[3000] h-auto max-w-4xl mx-auto shadow-2xl brightness-100': viewFullId
                             }">
                        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-sm bg-gray-900/40 rounded-xl transition-all" *ngIf="!viewFullId">
                          <span class="text-white text-[8px] font-bold uppercase tracking-widest px-3 py-1.5 border border-white/20">🔍 View Full Image</span>
                        </div>
                      </div>
                    </div>
                </div>

                <div class="space-y-8">
                    <div class="bg-gray-50/80 rounded-3xl p-6 border border-gray-100 space-y-4">
                        <div class="flex items-center justify-between">
                           <label class="text-[8px] font-bold uppercase tracking-[2px] text-gray-400">Current Cycle</label>
                           <span class="text-[9px] font-bold uppercase tracking-[2px] px-2 py-1 rounded bg-white shadow-sm"
                                 [class.text-emerald-500]="selectedBed?.paymentHistory?.[0]?.status === 'Paid'"
                                 [class.text-amber-500]="selectedBed?.paymentHistory?.[0]?.status !== 'Paid'">
                            {{selectedBed?.paymentHistory?.[0]?.status}}
                           </span>
                        </div>
                        <p class="text-2xl font-bold tracking-tighter">₹{{selectedBed?.monthlyRent}}</p>
                        <button (click)="togglePayment()" 
                                class="w-full py-3 bg-white border border-gray-200 text-[9px] font-bold uppercase tracking-[2px] hover:bg-gray-900 hover:text-white transition-all rounded-xl">
                          Toggle Payment Status
                        </button>
                    </div>

                    <div class="space-y-4">
                        <label class="text-[8px] font-bold uppercase tracking-[2px] text-gray-400">Adjustment</label>
                        <div class="flex gap-2">
                           <input type="number" [(ngModel)]="editMonthlyRent" 
                                  class="flex-1 bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-4 py-3 rounded-xl text-sm font-bold tracking-tight">
                           <button (click)="updateRent()" class="bg-primary text-white px-4 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest">Update</button>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div class="p-10 border-t border-gray-50 bg-gray-50/30 flex gap-4">
            <button (click)="closeAdminManagerModal()" class="flex-1 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 hover:text-gray-900 transition-colors">Dismiss</button>
            <button (click)="vacateFromModal()" 
                    class="flex-[2] py-4 bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-[3px] rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-xl shadow-red-100">
              Vacate & Final Settlement
            </button>
          </div>
        </div>
      </div>

      <!-- Add Room Modal (Admin) -->
      <div class="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" *ngIf="showAddRoomModal" (click)="closeAddRoomModal()">
        <div class="bg-white rounded-[40px] w-full max-w-md overflow-hidden shadow-2xl animate-[scaleIn_0.3s_ease-out] flex flex-col max-h-[95vh] sm:max-h-[90vh]" (click)="$event.stopPropagation()">
          <div class="bg-gray-50/50 p-10 border-b border-gray-100 text-center text-indigo-900 shrink-0">
            <h3 class="font-display text-2xl font-bold mb-2">New Room Profile</h3>
            <p class="text-[9px] font-bold uppercase tracking-[3px] opacity-60">System Inventory Update</p>
          </div>
          
          <div class="p-10 space-y-6 overflow-y-auto custom-scrollbar flex-1">
            <div class="space-y-3">
              <label class="text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Base Designation (e.g., 101)</label>
              <input type="text" [(ngModel)]="newRoom.id"
                     class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all">
            </div>
            
            <label class="flex items-center gap-4 group cursor-pointer p-4 rounded-2xl hover:bg-gray-50 transition-colors bg-indigo-50/30">
               <div class="relative w-12 h-6 bg-gray-200 rounded-full transition-colors" [class.bg-primary]="isSubDivided">
                 <input type="checkbox" id="subDivide" [(ngModel)]="isSubDivided" class="sr-only peer">
                 <div class="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
               </div>
               <span class="text-[10px] font-bold uppercase tracking-widest text-gray-500">Enable Sub-Division (A, B, C)</span>
            </label>

            <div class="animate-[fadeIn_0.3s_ease-out]" *ngIf="isSubDivided">
              <label class="text-[10px] font-bold uppercase tracking-[2px] text-gray-400 block mb-2">Defining Suffixes</label>
              <input type="text" [(ngModel)]="subRoomSuffixes" placeholder="A, B, C"
                     class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all">
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-3">
                <label class="text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Architecture</label>
                <select [(ngModel)]="newRoom.type" 
                        class="w-full bg-gray-50 border border-transparent focus:border-indigo-300 focus:bg-white focus:outline-none px-6 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest appearance-none transition-all">
                  <option value="4-Sharing">4-Sharing</option>
                  <option value="3-Sharing">3-Sharing</option>
                  <option value="2-Sharing">2-Sharing</option>
                  <option value="Single">Single</option>
                </select>
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Beds</label>
                <input type="number" [(ngModel)]="newRoomBedCount" min="1" max="6"
                       class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all text-center">
              </div>
            </div>

            <div class="space-y-3">
              <label class="text-[10px] font-bold uppercase tracking-[2px] text-gray-400">Base Valuation (₹)</label>
              <input type="number" [(ngModel)]="newRoom.price"
                     class="w-full bg-gray-900 text-white border border-transparent focus:border-indigo-400 focus:outline-none px-6 py-5 rounded-2xl text-xl font-bold tracking-tight transition-all shadow-xl shadow-indigo-100">
            </div>
          </div>

          <div class="p-10 border-t border-gray-50 bg-gray-50/30 flex gap-4">
            <button (click)="closeAddRoomModal()" class="flex-1 py-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-400 hover:text-gray-900 transition-colors">Cancel</button>
            <button (click)="addNewRoom()" [disabled]="!newRoom.id || !newRoom.price"
                    class="flex-[2] py-4 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[3px] rounded-2xl hover:bg-black transition-all shadow-2xl shadow-gray-200 disabled:opacity-50">
              Commit Inventory
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #CBD5E0; }
  `]
})
export class BookingComponent {
  rooms$: Observable<Room[]>;
  isAdmin$: Observable<boolean>;
  private isAdminLocal = false;

  selectedBed: Bed | null = null;
  selectedRoom: Room | null = null;
  showModal = false;
  showAdminManagerModal = false;
  residentName = '';
  phone = '';
  address = '';
  profilePic = '';
  addressProof = '';
  joinDate = new Date().toISOString().slice(0, 10);
  maintenancePrice: number | null = null;
  customMonthlyRent: number | null = null;
  editMonthlyRent: number | null = null;
  viewFullId = false;

  // Admin
  showAddRoomModal = false;
  isSubDivided = false;
  subRoomSuffixes = 'A, B, C';
  newRoom: Partial<Room> = { type: '4-Sharing', features: ['AC', 'WiFi'] };
  newRoomBedCount = 4;

  constructor(
    private bookingService: BookingService, 
    private authService: AuthService,
    private notificationService: NotificationService
  ) {
    this.rooms$ = this.bookingService.rooms$;
    this.isAdmin$ = this.authService.isAdmin$;
    this.authService.isAdmin$.subscribe(val => this.isAdminLocal = val);
  }

  selectBed(room: Room, bed: Bed) {
    this.selectedRoom = room;
    this.selectedBed = bed;
    this.customMonthlyRent = room.price;
    this.joinDate = new Date().toISOString().slice(0, 10);

    if (bed.isOccupied) {
      this.editMonthlyRent = bed.monthlyRent || room.price;
      this.authService.isAdmin$.subscribe(isAdmin => {
        if (isAdmin) {
          this.showAdminManagerModal = true;
          
          if (bed.phone) {
            this.authService.getResidentProfile(bed.phone).subscribe({
              next: (freshProfile: any) => {
                this.selectedBed = {
                  ...this.selectedBed,
                  ...freshProfile,
                  residentName: freshProfile.name || (this.selectedBed ? this.selectedBed.residentName : '')
                };
              },
              error: (err) => console.warn('Could not fetch fresh profile:', err)
            });
          }
        }
      }).unsubscribe();
      return;
    }
    
    this.showModal = true;
  }

  isUploadingProfile = false;
  isUploadingID = false;
  profilePicPreview = '';
  addressProofPreview = '';

  onFileSelected(event: any, type: 'profilePic' | 'addressProof') {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (type === 'profilePic') this.profilePicPreview = reader.result as string;
        else this.addressProofPreview = reader.result as string;
      };
      reader.readAsDataURL(file);

      if (type === 'profilePic') this.isUploadingProfile = true;
      else this.isUploadingID = true;

      this.bookingService.uploadFile(file).subscribe({
        next: (res: any) => {
          if (type === 'profilePic') {
            this.profilePic = res.filePath;
            this.isUploadingProfile = false;
          } else {
            this.addressProof = res.filePath;
            this.isUploadingID = false;
          }
        },
        error: (err: any) => {
          console.error('Upload failed', err);
          this.notificationService.show('Image upload failed. Try a smaller file.', 'error');
          if (type === 'profilePic') this.isUploadingProfile = false;
          else this.isUploadingID = false;
        }
      });
    }
  }

  getImageUrl(path: string): string {
    if (!path) return 'assets/default-avatar.png';
    if (path.startsWith('data:')) return path;
    const serverUrl = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
    return serverUrl + path;
  }

  confirmBooking() {
    const isValid = this.isAdminLocal 
      ? (this.residentName && this.phone && this.joinDate && this.maintenancePrice !== null && this.customMonthlyRent !== null)
      : (this.residentName && this.phone && this.joinDate && this.maintenancePrice !== null && this.customMonthlyRent !== null && this.address && this.addressProof && this.profilePic);

    if (this.selectedRoom && this.selectedBed && isValid) {
      this.bookingService.bookBed(
        this.selectedRoom.id, 
        this.selectedBed.id, 
        this.residentName,
        this.phone,
        this.maintenancePrice!,
        this.customMonthlyRent!,
        this.address || '',
        this.addressProof || '',
        this.profilePic || '',
        this.joinDate
      ).subscribe({
        next: () => {
          this.authService.refreshResidentProfile();
          this.closeModal();
          this.notificationService.show('Bed booked successfully!', 'success');
        },
        error: (err) => {
          this.notificationService.show(err.error?.msg || 'Booking failed', 'error');
        }
      });
    }
  }

  closeModal() {
    this.showModal = false;
    this.selectedBed = null;
    this.selectedRoom = null;
    this.residentName = '';
    this.phone = '';
    this.address = '';
    this.profilePic = '';
    this.addressProof = '';
    this.joinDate = new Date().toISOString().slice(0, 10);
    this.maintenancePrice = null;
    this.customMonthlyRent = null;
  }

  togglePayment() {
    if (this.selectedRoom && this.selectedBed) {
      this.bookingService.togglePaymentStatus(this.selectedRoom.id, this.selectedBed.id);
      this.notificationService.show('Payment status updated', 'success');
    }
  }

  vacateFromModal() {
    if (this.selectedRoom && this.selectedBed) {
      if (confirm(`Are you sure you want to vacate ${this.selectedBed.residentName}?`)) {
        this.bookingService.vacateBed(this.selectedRoom.id, this.selectedBed.id);
        this.notificationService.show('Resident vacated successfully', 'info');
        this.closeAdminManagerModal();
      }
    }
  }

  updateRent() {
    if (this.selectedRoom && this.selectedBed && this.editMonthlyRent) {
      this.bookingService.updateBedRent(this.selectedRoom.id, this.selectedBed.id, this.editMonthlyRent);
      this.notificationService.show('Monthly rent updated', 'success');
    }
  }

  closeAdminManagerModal() {
    this.showAdminManagerModal = false;
    this.selectedBed = null;
    this.selectedRoom = null;
  }

  closeAddRoomModal() {
    this.showAddRoomModal = false;
    this.newRoom = { type: '4-Sharing', features: ['AC', 'WiFi'] };
    this.newRoomBedCount = 4;
    this.isSubDivided = false;
    this.subRoomSuffixes = 'A, B, C';
  }

  addNewRoom() {
    if (this.newRoom.id && this.newRoom.price && this.newRoom.type) {
      const roomIdsToCreate: string[] = [];

      if (this.isSubDivided) {
        const suffixes = this.subRoomSuffixes.split(',').map(s => s.trim()).filter(s => s);
        suffixes.forEach(suffix => {
          roomIdsToCreate.push(`${this.newRoom.id}${suffix}`);
        });
      } else {
        roomIdsToCreate.push(this.newRoom.id!);
      }

      roomIdsToCreate.forEach(roomId => {
        const beds: Bed[] = [];
        for (let i = 1; i <= this.newRoomBedCount; i++) {
          beds.push({
            id: `${roomId}-B${i}`,
            number: i,
            isOccupied: false
          });
        }

        const room: Room = {
          id: roomId,
          type: this.newRoom.type!,
          price: this.newRoom.price!,
          image: '🆕',
          features: [...(this.newRoom.features || [])],
          beds: beds
        };

        this.bookingService.addRoom(room);
      });

      this.closeAddRoomModal();
    }
  }

  deleteRoom(roomId: string) {
    if (confirm('Are you sure you want to delete this room?')) {
      this.bookingService.deleteRoom(roomId);
    }
  }
}
