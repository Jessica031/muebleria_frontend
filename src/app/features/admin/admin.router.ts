import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'panel-control', pathMatch: 'full' },

  // Panel de control / dashboard
  {
    path: 'panel-control',
    loadComponent: () =>
      import('./modules/panel_control_admin').then(
        (m) => m.PanelControlAdminComponent
      ),
  },

  // Brand
 

  // Category
  


  // Product
  {
    path: 'product',
    loadComponent: () =>
      import('./product/gestion_productos').then(
        (m) => m.GestionProductosComponent
      ),
  },

  // User

];