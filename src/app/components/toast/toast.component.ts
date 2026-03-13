import { Component, OnInit } from '@angular/core';
import { NotificationService, Notification } from '../../services/notification.service';

@Component({
  selector: 'app-toast',
  template: `
    <div class="fixed top-3 left-3 right-3 sm:top-5 sm:left-auto sm:right-5 z-[9999] flex flex-col gap-3 pointer-events-none">
      <div *ngFor="let toast of toasts"
           class="pointer-events-auto w-full sm:min-w-[300px] sm:max-w-[450px] bg-white rounded-2xl shadow-2xl flex items-center gap-4 relative overflow-hidden cursor-pointer border-l-4 transition-all animate-slideIn"
           [ngClass]="{
             'border-emerald-500': toast.type === 'success',
             'border-rose-500': toast.type === 'error',
             'border-amber-500': toast.type === 'warning',
             'border-indigo-500': toast.type === 'info'
           }"
           (click)="removeToast(toast)">
        <div class="text-2xl shrink-0 pl-4 py-4">{{ getIcon(toast.type) }}</div>
        <div class="flex-1 py-4">
          <p class="m-0 font-bold text-gray-900 text-sm md:text-base leading-tight">{{ toast.message }}</p>
        </div>
        <button class="bg-none border-none text-2xl text-gray-400 cursor-pointer pr-5 leading-none hover:text-gray-600 transition-colors">&times;</button>
        <div class="absolute bottom-0 left-0 h-1 animate-progress"
             [ngClass]="{
               'bg-emerald-500/30': toast.type === 'success',
               'bg-rose-500/30': toast.type === 'error',
               'bg-amber-500/30': toast.type === 'warning',
               'bg-indigo-500/30': toast.type === 'info'
             }"></div>
      </div>
    </div>
  `,
  styles: []
})
export class ToastComponent implements OnInit {
  toasts: Notification[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    this.notificationService.notifications$.subscribe(notification => {
      this.toasts.push(notification);
      setTimeout(() => {
        this.removeToast(notification);
      }, 4000);
    });
  }

  getIcon(type: string) {
    switch (type) {
      case 'success': return '\u2705';
      case 'error': return '\u274C';
      case 'warning': return '\u26A0\uFE0F';
      default: return '\u2139\uFE0F';
    }
  }

  removeToast(notification: Notification) {
    this.toasts = this.toasts.filter(t => t !== notification);
  }
}
