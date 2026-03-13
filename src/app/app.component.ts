import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'womens-hostel-app';
  showHome = true;
  isAdmin = false;
  isLoggedIn = false;
  isMenuOpen = false;

  constructor(private router: Router, private authService: AuthService) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showHome = this.router.url === '/' || this.router.url.startsWith('/#');
        this.closeMenu();
      }
    });

    this.authService.isAdmin$.subscribe(isAdmin => this.isAdmin = isAdmin);
    this.authService.isLoggedIn$.subscribe(isLoggedIn => this.isLoggedIn = isLoggedIn);
  }

  isHomePage(): boolean {
    return this.showHome;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  logoutAndClose() {
    this.authService.logout();
    this.closeMenu();
  }

  logout() {
    this.authService.logout();
  }
}
