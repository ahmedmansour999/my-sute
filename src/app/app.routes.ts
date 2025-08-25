import { Routes } from '@angular/router';
import { authRoutes } from './feature/Auth/auth.routes';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  ...authRoutes
];
