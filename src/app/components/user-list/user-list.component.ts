import { Component } from '@angular/core';
import { UserService, User } from '../../services/user.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-list',
  template: `
    <section id="user-list" class="bg-gray-50 py-24 md:py-32 px-4 md:px-8">
      <div class="max-w-4xl mx-auto space-y-16">
        <div class="text-center space-y-4 animate-fadeInUp">
            <h2 class="font-display text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Active Inquiries</h2>
            <div class="flex items-center justify-center gap-4">
                <div class="h-px w-10 bg-indigo-100"></div>
                <p class="text-[10px] font-bold text-primary uppercase tracking-[4px]">Verified Submission Real-Time Feed</p>
                <div class="h-px w-10 bg-indigo-100"></div>
            </div>
        </div>
        
        <div class="space-y-6">
          <div *ngIf="(users$ | async)?.length === 0" 
               class="bg-white rounded-[32px] border border-gray-100 p-16 text-center shadow-sm animate-pulse">
            <span class="text-4xl block mb-4 opacity-20">📭</span>
            <p class="text-[10px] font-extrabold uppercase tracking-widest text-gray-700">Zero active transmission packets.</p>
            <p class="text-gray-300 text-xs mt-2">Initialize a contact inquiry to populate this verified interface.</p>
          </div>
          
          <div *ngFor="let user of users$ | async; let i = index" 
               class="bg-white rounded-[32px] border border-gray-100 p-8 md:p-10 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group animate-[fadeInUp_0.6s_ease-out]">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 border-b border-gray-50 pb-8">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-primary font-display text-xl group-hover:bg-primary group-hover:text-white transition-colors">
                  {{i + 1}}
                </div>
                <div>
                  <h3 class="text-lg font-bold text-gray-900 tracking-tight">{{user.name}}</h3>
                  <span class="text-[9px] font-bold uppercase tracking-widest text-emerald-500 bg-emerald-50 px-2.5 py-1 rounded-full">Secure Entry</span>
                </div>
              </div>
              <span class="text-[9px] font-extrabold uppercase tracking-[2px] text-gray-700 bg-gray-50 px-4 py-2 rounded-xl">
                Timestamp: {{user.timestamp}}
              </span>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 px-2">
              <div class="space-y-1">
                <label class="text-[9px] font-extrabold uppercase tracking-widest text-gray-700">Electronic Mail</label>
                <p class="text-sm font-bold text-gray-700">{{user.email}}</p>
              </div>
              <div class="space-y-1">
                <label class="text-[9px] font-extrabold uppercase tracking-widest text-gray-700">Voice Link</label>
                <p class="text-sm font-bold text-gray-700 tracking-wider">{{user.phone}}</p>
              </div>
            </div>
            
            <div class="bg-gray-50 rounded-2xl p-6 border-l-4 border-indigo-200">
              <label class="block text-[8px] font-extrabold uppercase tracking-widest text-gray-700 mb-3 ml-1">Direct Message Transmission</label>
              <p class="text-gray-600 text-sm italic leading-relaxed font-light">"{{user.message}}"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: ``
})
export class UserListComponent {
  users$: Observable<User[]>;

  constructor(private userService: UserService) {
    this.users$ = this.userService.users$;
  }
}
