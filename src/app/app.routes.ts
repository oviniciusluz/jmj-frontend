import { Routes } from '@angular/router';
import { LoginPageComponent } from './features/login/login.page';
import { BookingsPageComponent } from './features/bookings/bookings.page';
import { RegisterPageComponent } from './features/register/register.page';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'bookings'
  },
  {
    path: 'login',
    component: LoginPageComponent
  },
  {
    path: 'register',
    component: RegisterPageComponent
  },
  {
    path: 'bookings',
    canActivate: [authGuard],
    component: BookingsPageComponent
  },
  {
    path: '**',
    redirectTo: 'bookings'
  }
];
