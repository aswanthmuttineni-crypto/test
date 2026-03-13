import { Component } from '@angular/core';

@Component({
  selector: 'app-safety',
  template: `
    <section class="bg-white py-32 md:py-48 px-4 md:px-8">
        <div class="max-w-7xl mx-auto">
            <div class="text-center mb-24 md:mb-32 space-y-4 animate-[fadeInUp_0.8s_ease-out]">
                <h2 class="font-display text-5xl md:text-7xl font-bold text-gray-900 tracking-tight">Impenetrable Safety</h2>
                <div class="flex items-center justify-center gap-4">
                    <div class="h-px w-12 bg-indigo-100"></div>
                    <p class="text-[10px] md:text-[12px] font-bold text-primary uppercase tracking-[6px] md:tracking-[10px]">Multi-Layered Security Protocol</p>
                    <div class="h-px w-12 bg-indigo-100"></div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                <div class="group p-12 bg-gray-50 rounded-[40px] hover:bg-gray-900 transition-all duration-500 hover:-translate-y-4 shadow-sm hover:shadow-2xl">
                    <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary/20 transition-colors shadow-sm">
                        <span class="text-3xl">🔒</span>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 group-hover:text-white mb-6 uppercase tracking-widest text-[14px]">24/7 Shield</h3>
                    <p class="text-sm leading-relaxed text-gray-500 group-hover:text-gray-400 font-light">
                        Round-the-clock professional security personnel with strictly enforced visitor registries and real-time monitoring.
                    </p>
                </div>

                <div class="group p-12 bg-gray-50 rounded-[40px] hover:bg-gray-900 transition-all duration-500 hover:-translate-y-4 shadow-sm hover:shadow-2xl">
                    <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary/20 transition-colors shadow-sm">
                        <span class="text-3xl">📹</span>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 group-hover:text-white mb-6 uppercase tracking-widest text-[14px]">Sentinel Grid</h3>
                    <p class="text-sm leading-relaxed text-gray-500 group-hover:text-gray-400 font-light">
                        High-definition AI-integrated CCTV surveillance covering every corridor, entry point, and common space 24/7.
                    </p>
                </div>

                <div class="group p-12 bg-gray-50 rounded-[40px] hover:bg-gray-900 transition-all duration-500 hover:-translate-y-4 shadow-sm hover:shadow-2xl">
                    <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary/20 transition-colors shadow-sm">
                        <span class="text-3xl">🔑</span>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 group-hover:text-white mb-6 uppercase tracking-widest text-[14px]">Bio-Access</h3>
                    <p class="text-sm leading-relaxed text-gray-500 group-hover:text-gray-400 font-light">
                        Ultra-modern biometric authentication systems ensuring exclusive access only to verified residents and staff.
                    </p>
                </div>

                <div class="group p-12 bg-gray-50 rounded-[40px] hover:bg-gray-900 transition-all duration-500 hover:-translate-y-4 shadow-sm hover:shadow-2xl">
                    <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary/20 transition-colors shadow-sm">
                        <span class="text-3xl">🚨</span>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 group-hover:text-white mb-6 uppercase tracking-widest text-[14px]">Rapid Response</h3>
                    <p class="text-sm leading-relaxed text-gray-500 group-hover:text-gray-400 font-light">
                        Instant-trigger emergency protocols with direct redundant links to local emergency services and police.
                    </p>
                </div>
            </div>
            
            <div class="mt-32 p-12 bg-indigo-50/50 rounded-[40px] border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-8">
                <div class="space-y-2 text-center md:text-left">
                    <h4 class="text-[10px] font-bold uppercase tracking-[4px] text-primary">Resident Confidence</h4>
                    <p class="text-gray-600 font-light italic">"Our multi-layer security grid is designed to provide complete mental tranquility for every resident."</p>
                </div>
                <div class="flex items-center gap-4 py-3 px-8 bg-white rounded-full shadow-sm border border-indigo-100">
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span class="text-[10px] font-bold uppercase tracking-widest text-gray-900">All Systems Operational</span>
                </div>
            </div>
        </div>
    </section>
  `,
  styles: ``
})
export class SafetyComponent {

}
