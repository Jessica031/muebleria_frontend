import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './core/admin-layouts/admin-layout';
import { PublicLayoutComponent } from './core/public-layouts/public-layout';
import { LoginComponent } from './features/auth/login/login';
import { Register } from './features/auth/registro/registro';
// import { adminGuard } from './core/guards/admin.guard'; // ← descomentá con el nombre real de tu guard

export const routes: Routes = [
  // ---- Rutas públicas (cliente) ----
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/cliente/inicio/inicio').then(m => m.Inicio),
      },
      {
        path: 'catalogo',
        loadComponent: () => import('./features/cliente/catalogo/catalogo').then(m => m.Catalogo),
      },
      {
        path: 'catalogo/:id',
        loadComponent: () =>
          import('./features/cliente/detalle-producto/detalle-producto').then(m => m.DetalleProducto),
      },
      // {
      //   path: 'carrito',
      //   loadComponent: () => import('./features/cliente/carrito/carrito').then(m => m.Carrito),
      // },
    ],
  },

  // ---- Rutas auth ----
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: Register },

  // ---- Rutas admin ----
  {
    path: 'admin',
    component: AdminLayoutComponent,
    // canActivate: [adminGuard], // ← protege todo el panel
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () => import('./features/admin/admin.router').then(m => m.ADMIN_ROUTES),
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
