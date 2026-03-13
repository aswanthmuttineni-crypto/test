import { Component } from '@angular/core';
import { LoaderService } from '../../services/loader.service';

@Component({
  selector: 'app-loader',
  template: `
    <div class="fixed inset-0 w-screen h-screen bg-white/60 backdrop-blur-xl flex flex-col items-center justify-center z-[99999] animate-fadeIn" 
         *ngIf="loaderService.loading$ | async">
      <div class="relative flex flex-col items-center space-y-8">
        <!-- Modern Spinner -->
        <div class="relative w-24 h-24">
          <div class="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
          <div class="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-2xl"></div>
          <div class="absolute inset-4 border-2 border-primary/20 border-b-transparent rounded-full animate-[spin_1.5s_linear_infinite_reverse]"></div>
        </div>
        
        <div class="text-center space-y-2">
          <p class="font-display text-2xl font-bold text-gray-900 tracking-tight animate-pulse">Initializing Excellence</p>
          <div class="flex items-center justify-center gap-2">
            <span class="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span class="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span class="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce"></span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class LoaderComponent {
  constructor(public loaderService: LoaderService) {}
}
