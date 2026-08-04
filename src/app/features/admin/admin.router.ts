import { Routes } from '@angular/router';
import {GestionProductosComponent} from './product/gestion_productos';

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
  {
    path: 'brand',
    loadComponent: () =>
      import('./brand/...').then((m) => m.YourBrandComponent),
  },

  // Category
  {
    path: 'category',
    loadComponent: () =>
      import('./category/...').then((m) => m.YourCategoryComponent),
  },

  // Product
  {
    path: 'product', component: GestionProductosComponent, title: 'Productos'
    
  },

  // User

];