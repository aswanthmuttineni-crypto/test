import { Component } from '@angular/core';

@Component({
  selector: 'app-amenities',
  template: `
    <section id="amenities" class="px-8 py-32 bg-white/30">
        <div class="max-w-[1400px] mx-auto">
            <div class="text-center mb-20 animate-[fadeInUp_0.8s_ease-out]">
                <h2 class="font-display text-5xl md:text-6xl font-light mb-6 text-primary tracking-tight">Premium Amenities</h2>
                <p class="text-lg font-light tracking-[3px] uppercase text-gray-400">Everything you need for comfortable living</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
                <!-- Amenity Cards -->
                <div class="group relative p-12 border-2 border-indigo-100/50 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 hover:border-primary/30 overflow-hidden animate-[fadeInUp_0.6s_ease-out_both] delay-[100ms]">
                    <div class="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">🛏️</div>
                    <h3 class="font-display text-2xl font-semibold mb-4 text-gray-800">Furnished Rooms</h3>
                    <p class="text-gray-500 leading-relaxed font-light">Fully furnished rooms with comfortable beds, study desks, wardrobes, and personal storage space. Air conditioning and premium mattresses included.</p>
                </div>

                <div class="group relative p-12 border-2 border-indigo-100/50 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 hover:border-primary/30 overflow-hidden animate-[fadeInUp_0.6s_ease-out_both] delay-[200ms]">
                    <div class="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">🍽️</div>
                    <h3 class="font-display text-2xl font-semibold mb-4 text-gray-800">Meals Included</h3>
                    <p class="text-gray-500 leading-relaxed font-light">Nutritious breakfast and dinner prepared daily in our hygienic kitchen. Vegetarian and non-vegetarian options available with special dietary considerations.</p>
                </div>

                <div class="group relative p-12 border-2 border-indigo-100/50 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 hover:border-primary/30 overflow-hidden animate-[fadeInUp_0.6s_ease-out_both] delay-[300ms]">
                    <div class="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">🧺</div>
                    <h3 class="font-display text-2xl font-semibold mb-4 text-gray-800">Housekeeping</h3>
                    <p class="text-gray-500 leading-relaxed font-light">Daily room cleaning, laundry services, and maintenance support. Focus on your career while we take care of your living space.</p>
                </div>

                <div class="group relative p-12 border-2 border-indigo-100/50 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 hover:border-primary/30 overflow-hidden animate-[fadeInUp_0.6s_ease-out_both] delay-[400ms]">
                    <div class="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">📶</div>
                    <h3 class="font-display text-2xl font-semibold mb-4 text-gray-800">High-Speed WiFi</h3>
                    <p class="text-gray-500 leading-relaxed font-light">Unlimited high-speed internet throughout the property. Perfect for remote work, video calls, and streaming entertainment.</p>
                </div>

                <!-- <div class="group relative p-12 border-2 border-indigo-100/50 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 hover:border-primary/30 overflow-hidden animate-[fadeInUp_0.6s_ease-out_both] delay-[500ms]">
                    <div class="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">💪</div>
                    <h3 class="font-display text-2xl font-semibold mb-4 text-gray-800">Fitness Center</h3>
                    <p class="text-gray-500 leading-relaxed font-light">Well-equipped gym with modern cardio and strength training equipment. Maintain your wellness routine without leaving home.</p>
                </div> -->

                <!-- <div class="group relative p-12 border-2 border-indigo-100/50 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 hover:border-primary/30 overflow-hidden animate-[fadeInUp_0.6s_ease-out_both] delay-[600ms]">
                    <div class="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">🎮</div>
                    <h3 class="font-display text-2xl font-semibold mb-4 text-gray-800">Common Areas</h3>
                    <p class="text-gray-500 leading-relaxed font-light">Spacious recreation room, TV lounge, and reading area. Build lasting friendships in comfortable shared spaces.</p>
                </div> -->

                <!-- <div class="group relative p-12 border-2 border-indigo-100/50 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 hover:border-primary/30 overflow-hidden animate-[fadeInUp_0.6s_ease-out_both] delay-[700ms]">
                    <div class="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">🔌</div>
                    <h3 class="font-display text-2xl font-semibold mb-4 text-gray-800">24/7 Power Backup</h3>
                    <p class="text-gray-500 leading-relaxed font-light">Uninterrupted power supply with generator backup. Never worry about power cuts affecting your work or comfort.</p>
                </div> -->

                <div class="group relative p-12 border-2 border-indigo-100/50 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 hover:border-primary/30 overflow-hidden animate-[fadeInUp_0.6s_ease-out_both] delay-[800ms]">
                    <div class="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">🏥</div>
                    <h3 class="font-display text-2xl font-semibold mb-4 text-gray-800">First Aid</h3>
                    <p class="text-gray-500 leading-relaxed font-light">Basic medical supplies and emergency contact with nearby hospitals. Your health and safety are our priority.</p>
                </div>
            </div>
        </div>
    </section>
  `,
  styles: ``
})
export class AmenitiesComponent {

}
