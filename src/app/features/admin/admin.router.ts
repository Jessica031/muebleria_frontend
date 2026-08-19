import { Routes } from '@angular/router';
import {GestionProductosComponent} from './product/gestion_productos';
import {FormCategoryComponent} from './category/form-category/form-category';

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
      import('./brand/from-brand').then((m) => m.FormMarca),
  },

  // Category
  {
    path: 'category',
    loadComponent: () =>
      import('./category/form-category/form-category').then((m) => m.FormCategoryComponent),
  },

  // Product
  {
    path: 'product', component: GestionProductosComponent, title: 'Productos'
    
  },

    // Parent Categories
  {
    path: 'category-parent',
    loadChildren: () =>
      import('./category-parent/category-parent').then(
        (m) => m.PARENT_CATEGORY_ROUTES
      ),
  },

  // User

];