import { Component } from '@angular/core';

@Component({
  selector: 'app-location',
  template: `
    <section id="location" class="bg-gray-50 py-32 md:py-48 px-4 md:px-8">
        <div class="max-w-7xl mx-auto">
            <div class="text-center mb-24 md:mb-32 space-y-4 animate-[fadeInUp_0.8s_ease-out]">
                <h2 class="font-display text-5xl md:text-7xl font-bold text-gray-900 tracking-tight">Prime Access</h2>
                <div class="flex items-center justify-center gap-4">
                    <div class="h-px w-12 bg-gray-200"></div>
                    <p class="text-[10px] md:text-[12px] font-bold text-secondary uppercase tracking-[6px] md:tracking-[10px]">Strategic Landmark Positioning</p>
                    <div class="h-px w-12 bg-gray-200"></div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
                <!-- Visual/Map Placeholder -->
                <div class="relative group order-2 lg:order-1">
                    <div class="aspect-square md:aspect-video lg:aspect-square bg-white rounded-[60px] shadow-2xl overflow-hidden border-8 border-white flex flex-col items-center justify-center p-12 text-center group-hover:scale-[1.02] transition-transform duration-700">
                        <div class="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mb-8 animate-bounce">
                           <span class="text-4xl text-rose-500">📍</span>
                        </div>
                        <h3 class="font-display text-2xl font-bold text-gray-900 mb-4">Jaihind Enclave, VIP Hills</h3>
                        <p class="text-gray-500 text-sm leading-relaxed max-w-xs font-light">
                            Capital Park Road, Cyber Hills Colony, Madhapur, Hyderabad - 500081
                        </p>
                        <div class="mt-10 px-8 py-3 bg-gray-900 text-white rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-black transition-colors">
                            Explore Google Maps
                        </div>
                    </div>
                </div>

                <!-- Facilities Grid -->
                <div class="space-y-12 order-1 lg:order-2">
                    <div class="space-y-4">
                        <h3 class="text-[10px] font-bold uppercase tracking-[4px] text-gray-400">Hub Proximity matrix</h3>
                        <p class="text-3xl font-light text-gray-900 leading-tight">Conveniently connected to the heartbeat of Cyberabad.</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div *ngFor="let item of facilities" 
                             class="flex items-center justify-between p-6 bg-white rounded-3xl border border-gray-100 hover:border-secondary/20 hover:shadow-lg transition-all group">
                            <div class="flex items-center gap-4">
                                <span class="text-xl group-hover:scale-125 transition-transform">{{item.icon}}</span>
                                <span class="text-[11px] font-bold text-gray-700 uppercase tracking-tight">{{item.name}}</span>
                            </div>
                            <span class="text-[10px] font-bold text-secondary bg-rose-50 px-3 py-1 rounded-full uppercase tracking-widest">{{item.distance}}</span>
                        </div>
                    </div>

                    <div class="p-8 bg-gray-900 rounded-[40px] flex items-center gap-8 shadow-2xl">
                        <div class="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                            <span class="text-2xl">🍕</span>
                        </div>
                        <div>
                            <h4 class="text-white text-[11px] font-bold uppercase tracking-widest mb-1">Culinary Landmark</h4>
                            <p class="text-gray-400 text-xs font-light">Next door to the legendary Rameswaram Cafe.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  `,
  styles: ``
})
export class LocationComponent {
  facilities = [
    { name: 'HITEC City Hub', distance: '2.5 KM', icon: '🏢' },
    { name: 'Cyber Towers', distance: '3.0 KM', icon: '🏢' },
    { name: 'Metro Station', distance: '1.0 KM', icon: '🚇' },
    { name: 'Inorbit Mall', distance: '2.0 KM', icon: '🛒' },
    { name: 'Major Hospitals', distance: '1.5 KM', icon: '🏥' },
    { name: 'Financial Dist', distance: '4.0 KM', icon: '🏦' },
    { name: 'Banks / ATMs', distance: '0.5 KM', icon: '🏧' },
    { name: 'Bus Transit', distance: '0.3 KM', icon: '🚌' }
  ];
}
