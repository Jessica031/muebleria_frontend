import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './core/admin-layouts/admin-layout';
import { LoginComponent } from './features/auth/login/login';
import { RegistroComponent } from './features/auth/registro/registro';
import { PublicLayoutComponent } from './core/public-layouts/public-layout';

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

  // ---- Rutas publicas ----
{
  path: '',
  component: PublicLayoutComponent, 
  children: [
    // ...tus rutas públicas actuales
    {
      path: 'catalogo',
      loadComponent: () =>
        import('./features/cliente/catalogo/catalogo').then(m => m.Catalogo),
    },
    {
      path: 'catalogo/:id',
      loadComponent: () =>
        import('./features/cliente/detalle-producto/detalle-producto').then(m => m.DetalleProducto),
    },
  ],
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
