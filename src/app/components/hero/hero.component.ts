import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <section id="home" class="relative mt-20 overflow-hidden px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div class="absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(circle_at_top_right,_rgba(15,118,110,0.16),_transparent_32%),radial-gradient(circle_at_left,_rgba(234,88,12,0.12),_transparent_28%)] pointer-events-none"></div>
        <div class="absolute right-[6%] top-20 hidden h-40 w-40 rounded-full border border-white/40 bg-white/30 blur-2xl lg:block"></div>
        <div class="absolute left-[2%] top-1/2 hidden h-56 w-56 rounded-full bg-primary/10 blur-3xl lg:block"></div>

        <div class="max-w-[1400px] mx-auto relative z-10">
            <div class="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                <div class="animate-[fadeInUp_0.8s_ease-out_0.2s_both] text-center lg:text-left">
                    <span class="inline-flex items-center gap-3 rounded-full border border-primary/15 bg-white/80 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.35em] text-primary shadow-[0_20px_45px_rgba(15,118,110,0.08)] backdrop-blur">
                        <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
                        Women's Premium Hostel
                    </span>

                    <h1 class="mt-8 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-slate-900 sm:text-6xl lg:text-8xl">
                        Calm, secure
                        <span class="block text-gradient italic">city living</span>
                        for working women.
                    </h1>

                    <p class="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg lg:mx-0">
                        AJS Deluxe blends managed stay, reliable facilities, and a clean digital workflow so residents and admins both get a smoother hostel experience.
                    </p>

                    <div class="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                        <a href="#contact" class="cta-button min-w-[220px]">
                            Schedule a Visit
                        </a>
                        <a href="#rooms" class="inline-flex min-w-[220px] items-center justify-center rounded-full border border-slate-200 bg-white/85 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.28em] text-slate-700 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur hover:border-primary/30 hover:text-primary">
                            Explore Rooms
                        </a>
                    </div>

                    <div class="mt-12 grid gap-4 sm:grid-cols-3">
                        <div class="rounded-[28px] border border-white/70 bg-white/80 p-5 text-left shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur">
                            <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Safety First</p>
                            <p class="mt-3 text-3xl font-semibold tracking-tight text-slate-900">24/7</p>
                            <p class="mt-2 text-sm text-slate-500">Managed access and consistent supervision.</p>
                        </div>
                        <div class="rounded-[28px] border border-white/70 bg-white/80 p-5 text-left shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur">
                            <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Room Options</p>
                            <p class="mt-3 text-3xl font-semibold tracking-tight text-slate-900">1-4</p>
                            <p class="mt-2 text-sm text-slate-500">Sharing choices for budget and privacy balance.</p>
                        </div>
                        <div class="rounded-[28px] border border-white/70 bg-white/80 p-5 text-left shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur">
                            <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400">Digital Flow</p>
                            <p class="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Easy</p>
                            <p class="mt-2 text-sm text-slate-500">Online dues, profile updates, notices, and support.</p>
                        </div>
                    </div>
                </div>

                <div class="animate-[fadeInUp_0.8s_ease-out_0.35s_both]">
                    <div class="relative overflow-hidden rounded-[40px] border border-white/70 bg-[linear-gradient(145deg,_rgba(255,255,255,0.92),_rgba(240,253,250,0.88))] p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)]">
                        <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.14),_transparent_42%)]"></div>
                        <div class="relative grid gap-4">
                            <div class="rounded-[28px] bg-slate-900 p-6 text-white shadow-[0_20px_40px_rgba(15,23,42,0.24)]">
                                <p class="text-[10px] uppercase tracking-[0.35em] text-emerald-200">Stay Snapshot</p>
                                <h3 class="mt-4 font-display text-3xl font-semibold tracking-tight">Designed for comfort, not chaos.</h3>
                                <div class="mt-6 grid grid-cols-2 gap-4 text-sm text-slate-300">
                                    <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <p class="text-[10px] uppercase tracking-[0.28em] text-slate-400">Managed Meals</p>
                                        <p class="mt-2 font-semibold text-white">Weekly food updates</p>
                                    </div>
                                    <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <p class="text-[10px] uppercase tracking-[0.28em] text-slate-400">Resident Support</p>
                                        <p class="mt-2 font-semibold text-white">Quick complaint tracking</p>
                                    </div>
                                </div>
                            </div>

                            <div class="grid gap-4 sm:grid-cols-2">
                                <div class="rounded-[28px] border border-slate-200/70 bg-white/90 p-6">
                                    <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Ideal For</p>
                                    <ul class="mt-4 space-y-3 text-sm text-slate-600">
                                        <li>Working professionals</li>
                                        <li>Students and trainees</li>
                                        <li>Residents needing structured billing</li>
                                    </ul>
                                </div>
                                <div class="rounded-[28px] border border-primary/10 bg-primary/5 p-6">
                                    <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60">Highlights</p>
                                    <ul class="mt-4 space-y-3 text-sm text-slate-700">
                                        <li>Clean room inventory</li>
                                        <li>Monthly payment visibility</li>
                                        <li>Admin-resident communication</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  `,
  styles: ``
})
export class HeroComponent {

}
