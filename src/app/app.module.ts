import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeroComponent } from './components/hero/hero.component';
import { AmenitiesComponent } from './components/amenities/amenities.component';
import { SafetyComponent } from './components/safety/safety.component';
import { RoomsComponent } from './components/rooms/rooms.component';
import { LocationComponent } from './components/location/location.component';
import { ContactComponent } from './components/contact/contact.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { BookingComponent } from './components/booking/booking.component';
import { FoodMenuComponent } from './components/food-menu/food-menu.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/login/login.component';
import { LoaderComponent } from './components/loader/loader.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { LoaderInterceptor } from './services/loader.interceptor';

import { ProfileComponent } from './components/profile/profile.component';
import { ToastComponent } from './components/toast/toast.component';

@NgModule({
  declarations: [
    AppComponent,
    HeroComponent,
    AmenitiesComponent,
    SafetyComponent,
    RoomsComponent,
    LocationComponent,
    ContactComponent,
    UserListComponent,
    BookingComponent,
    FoodMenuComponent,
    DashboardComponent,
    LoginComponent,
    LoaderComponent,
    ProfileComponent,
    ToastComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
// Trigger re-build after tsconfig update
