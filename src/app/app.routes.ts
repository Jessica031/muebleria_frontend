import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './core/admin-layouts/admin-layout';

export const routes: Routes = [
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
