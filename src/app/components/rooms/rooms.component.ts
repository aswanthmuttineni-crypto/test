import { Component } from '@angular/core';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-rooms',
  standalone: false,
  template: `
    <section id="rooms" class="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div class="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.08),_transparent_50%)]"></div>

      <div class="max-w-[1400px] mx-auto relative z-10">
        <div class="text-center mb-16 animate-[fadeInUp_0.8s_ease-out]">
          <span class="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.35em] text-slate-500 shadow-[0_18px_40px_rgba(15,23,42,0.06)] backdrop-blur">
            Room Collection
          </span>
          <h2 class="mt-7 font-display text-5xl md:text-6xl font-semibold mb-5 text-slate-900 tracking-[-0.05em]">
            Accommodation Options
          </h2>
          <p class="mx-auto max-w-3xl text-base sm:text-lg leading-8 text-slate-500">
            Choose a stay format that fits your budget, privacy level, and daily routine.
            Every option is structured for comfort and operational clarity.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
          <div
            *ngFor="let room of rooms$ | async"
            class="group relative overflow-hidden rounded-[32px] border border-white/70 bg-white/88 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_28px_70px_rgba(15,23,42,0.12)] animate-[fadeInUp_0.6s_ease-out_both] delay-[100ms]"
          >
            <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-10"></div>
            <div class="absolute right-0 top-0 h-36 w-36 translate-x-10 -translate-y-10 rounded-full bg-primary/10 blur-3xl"></div>

            <div class="relative h-[230px] overflow-hidden bg-[linear-gradient(145deg,_rgba(240,253,250,0.95),_rgba(239,246,255,0.9))] p-8">
              <div class="flex h-full flex-col justify-between">
                <div class="flex items-start justify-between">
                  <span class="rounded-full border border-primary/10 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.28em] text-primary shadow-sm">
                    {{ room.id }}
                  </span>
                  <span class="text-6xl transition-transform duration-700 group-hover:scale-110">{{ room.image }}</span>
                </div>

                <div>
                  <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Monthly stay from</p>
                  <div class="mt-3 flex items-end gap-1">
                    <span class="text-xl font-semibold text-primary">₹</span>
                    <span class="text-5xl font-semibold tracking-[-0.06em] text-slate-900">{{ room.price }}</span>
                    <span class="mb-1 text-sm text-slate-400">/month</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="p-8">
              <div class="flex items-center justify-between gap-4">
                <h3 class="font-display text-3xl font-semibold text-slate-900 tracking-[-0.04em] transition-colors group-hover:text-primary">
                  {{ room.type }}
                </h3>
                <span class="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-slate-500">
                  {{ room.beds.length }} Beds
                </span>
              </div>

              <p class="mt-4 text-sm leading-7 text-slate-500">
                Thoughtfully managed room format with practical amenities and a cleaner stay
                experience for residents who want predictability.
              </p>

              <ul class="mt-6 grid gap-3 border-t border-slate-100 pt-6 text-sm text-slate-600">
                <li *ngFor="let feature of room.features" class="flex items-center gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">+</span>
                  {{ feature }}
                </li>
              </ul>

              <a
                href="#contact"
                class="mt-8 inline-flex w-full items-center justify-center rounded-[22px] bg-slate-900 px-6 py-4 text-center text-[10px] font-bold uppercase tracking-[0.24em] text-white no-underline transition-all duration-300 hover:bg-primary hover:shadow-[0_18px_40px_rgba(15,118,110,0.24)]"
              >
                Request This Room
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class RoomsComponent {
  rooms$ = this.bookingService.rooms$;

  constructor(private bookingService: BookingService) {}
}
