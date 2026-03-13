import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { BookingService } from '../../services/booking.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-profile',
  template: `
    <section class="min-h-[calc(100vh-5rem)] bg-gray-50 pb-10 sm:pb-12 md:pb-16 lg:pb-20 px-3 sm:px-4 md:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto animate-[fadeInUp_0.6s_ease-out]">
        <!-- Incomplete Profile Alert -->
        <div *ngIf="!profile.profilePic || !profile.address || !profile.addressProof" 
             class="mb-6 sm:mb-8 bg-amber-50 border-l-4 border-amber-500 p-4 sm:p-6 shadow-sm animate-[fadeInDown_0.6s_ease-out]">
          <div class="flex items-center gap-4">
            <span class="text-2xl animate-bounce">⚠️</span>
            <div>
              <h3 class="font-bold text-amber-900 uppercase tracking-widest text-[10px] mb-1">Incomplete Identity Profile</h3>
              <p class="text-xs text-amber-700 font-medium">To maintain your resident status and access full services, please upload your profile picture, permanent address, and Aadhaar document.</p>
            </div>
          </div>
        </div>

        <!-- Profile Main Card -->
        <div class="bg-white rounded-[32px] sm:rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
          
          <!-- Header/Hero Section -->
          <div class="p-6 sm:p-10 md:p-14 bg-gradient-to-br from-white to-gray-50/50 flex flex-col md:flex-row items-center gap-6 sm:gap-10">
            <div class="relative group">
              <div class="w-32 h-32 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 sm:border-8 border-white shadow-2xl bg-gray-100 flex items-center justify-center transition-all group-hover:scale-105">
                <img [src]="getImageUrl(profile.profilePic)" *ngIf="profile.profilePic" class="w-full h-full object-cover" alt="Profile">
                <span *ngIf="!profile.profilePic" class="text-5xl">👤</span>
                <!-- Multi-Tasking/Upload Overlay -->
                <div *ngIf="isUploadingProfile" class="absolute inset-0 bg-white/80 flex items-center justify-center animate-pulse">
                  <span class="text-2xl">⏳</span>
                </div>
              </div>
              <label for="profilePic" class="absolute bottom-2 right-2 w-12 h-12 bg-gray-900 border-4 border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-black transition-all shadow-lg active:scale-90">
                <span class="text-white text-xl">📸</span>
              </label>
              <input type="file" id="profilePic" (change)="onFileSelected($event, 'profilePic')" hidden accept="image/*">
            </div>

            <div class="text-center md:text-left">
              <h1 class="font-display text-4xl font-bold text-gray-900 mb-2 truncate max-w-md">{{ profile.name || 'Your Name' }}</h1>
              <div class="flex flex-wrap justify-center md:justify-start gap-4 items-center">
                <span class="px-4 py-1.5 bg-indigo-50 text-primary border border-indigo-100 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">Resident Access</span>
                <p class="text-gray-400 font-bold text-[11px] uppercase tracking-[2px] flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                   +91 {{ profile.phone }}
                </p>
              </div>
            </div>
          </div>

          <!-- Form Content -->
          <form (ngSubmit)="saveProfile()" #profileForm="ngForm" class="p-6 sm:p-10 md:p-14 space-y-8 sm:space-y-12">
            
            <!-- Personal Information Section -->
            <div class="space-y-8">
              <div class="flex items-center gap-6">
                <h2 class="text-[10px] font-bold uppercase tracking-[4px] text-gray-400 whitespace-nowrap">Personal Identity</h2>
                <div class="h-px w-full bg-gray-50"></div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-3">
                  <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Legal Full Name</label>
                  <div class="relative">
                    <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">👤</span>
                    <input type="text" [(ngModel)]="profile.name" name="name" required placeholder="Display Name"
                           class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-12 pr-6 py-5 rounded-3xl text-sm font-bold tracking-tight transition-all">
                  </div>
                </div>

                <div class="space-y-3">
                  <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Primary Contact (Verified)</label>
                  <div class="relative">
                    <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">📱</span>
                    <input type="text" [value]="profile.phone" disabled
                           class="w-full bg-gray-100 border border-transparent px-12 py-5 rounded-3xl text-sm font-bold tracking-tight text-gray-400 cursor-not-allowed">
                  </div>
                </div>

                <div class="space-y-3">
                  <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Date of Birth</label>
                  <div class="relative">
                    <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">🎂</span>
                    <input type="date" [(ngModel)]="profile.dateOfBirth" name="dateOfBirth"
                           class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-12 pr-6 py-5 rounded-3xl text-sm font-bold tracking-tight transition-all">
                  </div>
                </div>
              </div>

              <div class="space-y-3 col-span-2">
                <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Residential/Communication Address</label>
                <div class="relative">
                  <span class="absolute left-4 top-5 text-gray-300">🏠</span>
                  <textarea [(ngModel)]="profile.address" name="address" rows="3" placeholder="Enter your permanent residential address..."
                            class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none pl-12 pr-6 py-5 rounded-3xl text-sm font-light leading-relaxed transition-all"></textarea>
                </div>
              </div>
            </div>

            <!-- KYC Verification Section -->
            <div class="space-y-8">
              <div class="flex items-center gap-6">
                <h2 class="text-[10px] font-bold uppercase tracking-[4px] text-gray-400 whitespace-nowrap">Security & KYC</h2>
                <div class="h-px w-full bg-gray-50"></div>
              </div>

              <div class="space-y-4">
                <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Identity Verification Document (Aadhaar)</label>
                <div class="relative group min-h-[220px] bg-gray-50 border-2 border-dashed border-gray-100 rounded-[40px] flex items-center justify-center overflow-hidden hover:border-primary/30 transition-all cursor-pointer">
                  <!-- Empty/Initial State -->
                  <div class="text-center p-8" *ngIf="!profile.addressProof && !isUploadingID">
                    <span class="text-4xl block mb-4 opacity-20">📄</span>
                    <p class="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Initialize ID Upload</p>
                    <span class="text-[9px] text-gray-300 font-bold uppercase tracking-widest">Aadhaar Front Side Snapshot</span>
                  </div>

                  <!-- Uploading State -->
                  <div *ngIf="isUploadingID" class="bg-white/80 absolute inset-0 flex items-center justify-center animate-pulse z-20">
                     <span class="text-[10px] font-bold uppercase tracking-widest text-primary">Encrypting & Transmitting...</span>
                  </div>

                  <!-- Preview State -->
                  <div *ngIf="profile.addressProof && !isUploadingID" class="w-full h-100 flex items-center justify-center p-4">
                    <img [src]="getImageUrl(profile.addressProof)" class="max-w-full max-h-[400px] object-contain rounded-2xl shadow-lg border border-gray-100">
                    <div class="absolute inset-0 bg-gray-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span class="text-white text-[10px] font-bold uppercase tracking-[3px] border-2 border-white/30 px-6 py-3 rounded-full backdrop-blur-md">Modify Document</span>
                    </div>
                  </div>
                  
                  <input type="file" id="addressProof" (change)="onFileSelected($event, 'addressProof')" accept="image/*" 
                         class="absolute inset-0 opacity-0 cursor-pointer z-30 font-[0]">
                </div>
              </div>
            </div>

            <!-- Actions Footer -->
            <div class="flex flex-col md:flex-row gap-4 sm:gap-6 pt-8 sm:pt-10 border-t border-gray-50">
              <button type="button" routerLink="/dashboard" 
                      class="flex-1 py-5 text-[10px] font-bold uppercase tracking-[3px] text-gray-400 hover:text-gray-900 transition-colors">
                Discard Changes
              </button>
              <button type="submit" [disabled]="isUploadingProfile || isUploadingID"
                      class="flex-[2] py-5 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[4px] rounded-[30px] hover:bg-black hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-gray-200 disabled:opacity-50 disabled:cursor-not-allowed">
                {{ isUploadingProfile || isUploadingID ? 'Finalizing Sync...' : 'Synchronize Identity' }}
              </button>
            </div>
          </form>
        </div>

        <p class="text-center text-[9px] font-bold text-gray-500 uppercase tracking-[3px] mt-12 opacity-40">
          Last Synced Identity Layer: {{ (profile.updatedAt || 'Recently') | date:'medium' }}
        </p>
      </div>
    </section>
  `,
  styles: []
})
export class ProfileComponent implements OnInit {
  profile: any = {
    name: '',
    phone: '',
    address: '',
    profilePic: '',
    addressProof: '',
    dateOfBirth: ''
  };

  isUploadingProfile = false;
  isUploadingID = false;

  constructor(
    private authService: AuthService,
    private bookingService: BookingService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.authService.getProfile().subscribe({
      next: (user) => {
        this.profile = { ...this.profile, ...user };
      },
      error: (err) => {
        this.notificationService.show('Failed to load profile details', 'error');
      }
    });
  }

  onFileSelected(event: any, type: 'profilePic' | 'addressProof') {
    const file = event.target.files[0];
    if (file) {
      if (type === 'profilePic') this.isUploadingProfile = true;
      else this.isUploadingID = true;

      this.bookingService.uploadFile(file).subscribe({
        next: (res: any) => {
          this.profile[type] = res.filePath;
          this.isUploadingProfile = false;
          this.isUploadingID = false;
        },
        error: (err: any) => {
          this.notificationService.show('Upload failed. Try a smaller image.', 'error');
          this.isUploadingProfile = false;
          this.isUploadingID = false;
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

  saveProfile() {
    this.authService.updateProfile(this.profile).subscribe({
      next: (res) => {
        this.notificationService.show('Profile updated successfully!', 'success');
        this.authService.refreshResidentProfile();
      },
      error: (err) => {
        this.notificationService.show('Failed to update profile', 'error');
      }
    });
  }
}
