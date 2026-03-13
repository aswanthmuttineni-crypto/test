import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-login',
  template: `
    <section
      class="relative min-h-[calc(100vh-5rem)] overflow-hidden px-4 py-10 sm:px-6 lg:px-8 bg-slate-50"
    >
      <div
        class="absolute inset-0 bg-[linear-gradient(135deg,_#f8fafc,_#ecfeff_45%,_#fff7ed)]"
      ></div>
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.12),_transparent_30%)]"
      ></div>
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(249,115,22,0.10),_transparent_28%)]"
      ></div>
      <div
        class="absolute -right-12 top-10 h-[360px] w-[360px] rounded-full bg-primary/12 blur-[120px]"
      ></div>
      <div
        class="absolute -left-10 bottom-0 h-[320px] w-[320px] rounded-full bg-secondary/10 blur-[120px]"
      ></div>

      <div
        class="relative z-10 mx-auto grid max-w-6xl gap-8 items-center lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div
          class="hidden lg:flex lg:flex-col lg:items-center lg:text-center text-slate-900 animate-[fadeInUp_0.8s_ease-out]"
        >
          <span
            class="inline-flex items-center gap-3 rounded-full border border-primary/10 bg-white/80 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.35em] text-primary backdrop-blur shadow-[0_16px_35px_rgba(15,23,42,0.06)]"
          >
            Access Control
          </span>
          <h1
            class="mt-8 font-display text-6xl font-semibold leading-[1.02] tracking-[-0.06em]"
          >
            One portal for
            <span class="block text-primary italic">residents and admin.</span>
          </h1>
          <p class="mt-6 max-w-xl text-base leading-8 text-slate-600">
            Log in to manage bookings, monthly payments, food updates, profile
            documents, and day-to-day hostel communication from a single
            workflow.
          </p>
          <div class="mt-10 grid max-w-xl gap-4 sm:grid-cols-2">
            <div
              class="rounded-[28px] border border-white/70 bg-white/85 p-5 backdrop-blur shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
            >
              <p class="text-[10px] uppercase tracking-[0.3em] text-slate-500">
                Resident Access
              </p>
              <p class="mt-3 text-lg font-semibold text-slate-900">
                Profile, dues, alerts, and support.
              </p>
            </div>
            <div
              class="rounded-[28px] border border-white/70 bg-white/85 p-5 backdrop-blur shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
            >
              <p class="text-[10px] uppercase tracking-[0.3em] text-slate-500">
                Admin Access
              </p>
              <p class="mt-3 text-lg font-semibold text-slate-900">
                Rooms, residents, billing, and communication.
              </p>
            </div>
          </div>
        </div>

        <div class="w-full max-w-xl mx-auto animate-[fadeInUp_0.8s_ease-out]">
          <div
            class="overflow-hidden rounded-[36px] border border-white/90 bg-white/95 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur"
          >
            <div
              class="border-b border-slate-200 bg-[linear-gradient(180deg,_#f8fafc,_#ffffff)] p-10 text-center"
            >
              <span
                class="inline-flex rounded-full border border-primary/15 bg-primary/8 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.32em] text-primary"
              >
                Secure Sign In
              </span>
              <h2
                class="font-display mt-5 text-3xl font-bold text-gray-900 mb-2 tracking-tight"
              >
                {{
                  isResident
                    ? 'Resident Portal'
                    : isAdminRegister
                      ? 'Warden Registry'
                      : 'Administration'
                }}
              </h2>
              <p
                class="text-[10px] font-bold uppercase tracking-[3px] text-slate-500"
              >
                Identity Verification Required
              </p>
            </div>

            <div class="p-8 sm:p-10 space-y-8">
              <div
                class="grid grid-cols-2 gap-2 rounded-[22px] bg-slate-100 p-2 border border-slate-200"
              >
                <button
                  (click)="isResident = false"
                  [class]="
                    !isResident
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                      : 'text-slate-500 hover:text-slate-700'
                  "
                  class="py-3 text-[10px] font-bold uppercase tracking-widest rounded-2xl transition-all"
                >
                  Management
                </button>
                <button
                  (click)="isResident = true"
                  [class]="
                    isResident
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                      : 'text-slate-500 hover:text-slate-700'
                  "
                  class="py-3 text-[10px] font-bold uppercase tracking-widest rounded-2xl transition-all"
                >
                  Resident
                </button>
              </div>

              <form (ngSubmit)="onSubmit()" class="space-y-6">
                <div
                  *ngIf="!isResident"
                  class="space-y-6 animate-[fadeIn_0.3s_ease-out]"
                >
                  <div *ngIf="isAdminRegister" class="space-y-2">
                    <label
                      class="block text-[10px] font-bold uppercase tracking-[2px] text-slate-500 ml-4"
                      >Full Identity</label
                    >
                    <input
                      type="text"
                      [(ngModel)]="name"
                      name="name"
                      required
                      placeholder="Official Name"
                      class="w-full bg-slate-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[24px] text-sm font-bold tracking-tight transition-all"
                    />
                  </div>

                  <div class="space-y-2">
                    <label
                      class="block text-[10px] font-bold uppercase tracking-[2px] text-slate-500 ml-4"
                      >Phone / Access ID</label
                    >
                    <input
                      type="tel"
                      [(ngModel)]="phone"
                      name="phone"
                      required
                      placeholder="91XXXXXXXX"
                      class="w-full bg-slate-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[24px] text-sm font-bold tracking-tight transition-all text-indigo-600"
                    />
                  </div>

                  <div class="space-y-2">
                    <label
                      class="block text-[10px] font-bold uppercase tracking-[2px] text-slate-500 ml-4"
                      >Passcode</label
                    >
                    <input
                      type="password"
                      [(ngModel)]="password"
                      name="password"
                      required
                      placeholder="Enter secure passcode"
                      class="w-full bg-slate-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[24px] text-sm font-bold tracking-tight transition-all"
                    />
                  </div>

                  <div class="text-right">
                    <a
                      href="javascript:void(0)"
                      (click)="isAdminRegister = !isAdminRegister"
                      class="text-[9px] font-bold uppercase tracking-widest text-primary hover:text-indigo-700 transition-colors"
                    >
                      {{
                        isAdminRegister
                          ? 'Return to Vault Login'
                          : 'Register New Manager'
                      }}
                    </a>
                  </div>
                </div>

                <div
                  *ngIf="isResident"
                  class="space-y-6 animate-[fadeIn_0.3s_ease-out]"
                >
                  <div
                    class="rounded-[24px] border border-primary/10 bg-primary/5 px-5 py-4 text-left"
                  >
                    <p
                      class="text-[10px] font-bold uppercase tracking-[0.28em] text-primary/60"
                    >
                      Resident Login
                    </p>
                    <p class="mt-2 text-sm leading-6 text-slate-600">
                      Use the same resident name and phone number used during
                      booking.
                    </p>
                  </div>

                  <div class="space-y-2">
                    <label
                      class="block text-[10px] font-bold uppercase tracking-[2px] text-slate-500 ml-4"
                      >Registered Name</label
                    >
                    <input
                      type="text"
                      [(ngModel)]="residentName"
                      name="residentName"
                      required
                      placeholder="As per booking record"
                      class="w-full bg-slate-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[24px] text-sm font-bold tracking-tight transition-all"
                    />
                  </div>

                  <div class="space-y-2">
                    <label
                      class="block text-[10px] font-bold uppercase tracking-[2px] text-slate-500 ml-4"
                      >Primary Phone</label
                    >
                    <input
                      type="tel"
                      [(ngModel)]="phone"
                      name="phone"
                      required
                      placeholder="Registered mobile number"
                      class="w-full bg-slate-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[24px] text-sm font-bold tracking-tight transition-all text-secondary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  class="w-full py-6 bg-gray-900 text-white text-[11px] font-bold uppercase tracking-[4px] rounded-[24px] hover:bg-black hover:scale-[1.01] active:scale-95 transition-all shadow-[0_20px_40px_rgba(15,23,42,0.16)] cursor-pointer"
                >
                  {{
                    isResident
                      ? 'Initiate Link'
                      : isAdminRegister
                        ? 'Confirm Registry'
                        : 'Authorize Access'
                  }}
                </button>
              </form>
            </div>
          </div>

          <p
            class="text-center text-[9px] font-bold text-slate-500 uppercase tracking-[3px] mt-8"
          >
            Secure access layer active
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [],
})
export class LoginComponent {
  isResident = true;
  isAdminRegister = false;

  name = '';
  residentName = '';
  phone = '';
  password = '';

  allRooms: any[] = [];

  constructor(
    private authService: AuthService,
    private bookingService: BookingService,
  ) {
    this.bookingService.rooms$.subscribe((rooms) => (this.allRooms = rooms));
  }

  onSubmit() {
    if (this.isResident) {
      this.authService.residentLogin(
        this.residentName,
        this.phone,
        this.allRooms,
      );
    } else {
      if (this.isAdminRegister) {
        const appPassword = prompt('Enter Application Password:');
        if (appPassword !== 'Aswanth@555') {
          alert('Invalid Application Password!');
          return;
        }
        this.authService
          .register(this.name, this.phone, this.password)
          .subscribe({
            next: () => {
              this.isAdminRegister = false;
              this.authService.login(this.phone, this.password);
            },
          });
      } else {
        this.authService.login(this.phone, this.password);
      }
    }
  }
}
