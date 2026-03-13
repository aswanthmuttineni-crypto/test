import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-contact',
  template: `
    <section id="contact" class="bg-gray-900 py-32 md:py-48 px-4 md:px-8 relative overflow-hidden">
        <!-- Background Decorative Elements -->
        <div class="absolute top-0 left-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div class="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/5 blur-[120px] rounded-full translate-x-1/2 translate-y-1/2"></div>

        <div class="max-w-7xl mx-auto relative z-10">
            <div class="text-center mb-20 md:mb-32 space-y-4 animate-[fadeInUp_0.8s_ease-out]">
                <h2 class="font-display text-5xl md:text-7xl font-bold text-white tracking-tight">Direct Access</h2>
                <div class="flex items-center justify-center gap-4">
                    <div class="h-px w-12 bg-primary/40"></div>
                    <p class="text-[10px] md:text-[12px] font-bold text-gray-400 uppercase tracking-[6px] md:tracking-[10px]">Registry & Visitor Inquiry Portal</p>
                    <div class="h-px w-12 bg-primary/40"></div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                <!-- Contact Form Card -->
                <div class="bg-white rounded-[40px] p-10 md:p-16 shadow-2xl animate-[fadeInLeft_0.8s_ease-out]">
                    <form (ngSubmit)="onSubmit()" #contactForm="ngForm" class="space-y-10">
                        <div class="space-y-3">
                            <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Authorized Name</label>
                            <input type="text" name="name" [(ngModel)]="model.name" required placeholder="Full Name"
                                   class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[25px] text-sm font-bold tracking-tight transition-all">
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div class="space-y-3">
                                <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Email ID</label>
                                <input type="email" name="email" [(ngModel)]="model.email" required placeholder="Professional Email"
                                       class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[25px] text-sm font-bold tracking-tight transition-all">
                            </div>
                            <div class="space-y-3">
                                <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Verified Mobile</label>
                                <input type="tel" name="phone" [(ngModel)]="model.phone" required placeholder="+91 XXXXX XXXXX"
                                       class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[25px] text-sm font-bold tracking-tight transition-all">
                            </div>
                        </div>

                        <div class="space-y-3">
                            <label class="block text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-4">Inquiry Context</label>
                            <textarea name="message" [(ngModel)]="model.message" required rows="4" placeholder="Briefly describe your requirements..."
                                      class="w-full bg-gray-50 border border-transparent focus:border-primary/30 focus:bg-white focus:outline-none px-6 py-5 rounded-[25px] text-sm font-light leading-relaxed transition-all"></textarea>
                        </div>

                        <div class="pt-6">
                            <button type="submit" 
                                    class="w-full py-6 bg-gray-900 text-white text-[11px] font-bold uppercase tracking-[5px] rounded-[30px] hover:bg-black hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-gray-200 cursor-pointer">
                                Dispatch Message
                            </button>
                        </div>

                        <div *ngIf="successMessage" 
                             class="bg-emerald-50 border border-emerald-100 p-6 rounded-[25px] text-center animate-[fadeInScale_0.3s_ease-out]">
                            <p class="text-emerald-700 text-[10px] font-bold uppercase tracking-widest">{{ successMessage }}</p>
                        </div>
                    </form>
                </div>

                <!-- Contact Info Section -->
                <div class="space-y-16 lg:pl-10 animate-[fadeInRight_0.8s_ease-out]">
                    <div class="space-y-12">
                        <div class="flex items-start gap-8 group">
                            <div class="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-all cursor-default">
                                <span class="text-2xl">📞</span>
                            </div>
                            <div class="space-y-2">
                                <h4 class="text-[10px] font-bold text-gray-500 uppercase tracking-[4px]">Verified Hotline</h4>
                                <p class="text-xl md:text-2xl font-light text-white tracking-wide">+91 76764 43789</p>
                                <p class="text-xl md:text-2xl font-light text-white tracking-wide">+91 85558 31614</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-8 group">
                            <div class="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-all cursor-default">
                                <span class="text-2xl">✉️</span>
                            </div>
                            <div class="space-y-2">
                                <h4 class="text-[10px] font-bold text-gray-500 uppercase tracking-[4px]">Registry Mail</h4>
                                <p class="text-xl md:text-2xl font-light text-white tracking-wide overflow-hidden break-words">info&#64;ajsdeluxeList.com</p>
                                <p class="text-xl md:text-2xl font-light text-white tracking-wide overflow-hidden break-words">support&#64;ajsdeluxe.com</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-8 group">
                            <div class="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-all cursor-default">
                                <span class="text-2xl">📍</span>
                            </div>
                            <div class="space-y-2">
                                <h4 class="text-[10px] font-bold text-gray-500 uppercase tracking-[4px]">Physical Address</h4>
                                <p class="text-xl md:text-2xl font-light text-gray-300 leading-relaxed">
                                    Jaihind Enclave, VIP Hills,<br>Capital Park Road, Madhapur,<br>Hyderabad - 500081
                                </p>
                                <p class="text-[10px] font-bold text-primary uppercase tracking-widest pt-2">Adjacent to Rameshwaram Cafe</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-8 group">
                            <div class="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-all cursor-default">
                                <span class="text-2xl">🕐</span>
                            </div>
                            <div class="space-y-2">
                                <h4 class="text-[10px] font-bold text-gray-500 uppercase tracking-[4px]">Visitor Window</h4>
                                <p class="text-xl md:text-2xl font-light text-white tracking-wide">Sunday - Saturday: 9:00 - 18:00</p>
                                <!-- <p class="text-lg font-light text-gray-400 italic">Sunday: Strictly by Appointment</p> -->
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
export class ContactComponent {
  model = { name: '', email: '', phone: '', message: '' };
  successMessage = '';

  constructor(private userService: UserService) {}

  onSubmit() {
    if (this.model.name && this.model.email && this.model.phone && this.model.message) {
      // For now, we'll use a hardcoded adminId or attempt to find one.
      // In a real multi-tenant app, this would come from the hostel's context.
      const targetAdminId = '6998597c2d0685535ce79546'; // Defaulting to 'anusha' for demo

      this.userService.addUser({
        ...this.model,
        timestamp: new Date().toLocaleString()
      }, targetAdminId);
      
      this.successMessage = 'Thank you! Your inquiry has been submitted successfully.';
      this.model = { name: '', email: '', phone: '', message: '' };
      setTimeout(() => this.successMessage = '', 5000);
    }
  }
}
