import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './core/admin-layouts/admin-layout';
import { LoginComponent } from './features/auth/login/login';
import { RegistroComponent } from './features/auth/registro/registro';

export const routes: Routes = [
  // ---- Rutas auth ----
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'registro',
    component: RegistroComponent
  },
  // ---- Rutas admin ----
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () => import('./features/admin/admin.router').then(m => m.ADMIN_ROUTES),
      },
      
    ]
  },

  { path: '**', redirectTo: '' }

];
