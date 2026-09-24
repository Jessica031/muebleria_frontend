import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'panel-control', pathMatch: 'full' },

  // Panel de control / dashboard
  {
    path: 'panel-control',
    loadComponent: () =>
      import('./modules/panel-control-admin').then(
        (m) => m.PanelControlAdminComponent
      ),
  },

  // Brand
  {
    path: 'list-brand', 
    loadComponent: () =>
      import('./brand/list-brand/list-brand').then((m) => m.ListBrand), 
  },
  {
    path: 'form-brand', 
    loadComponent: () =>
      import('./brand/form-brand/form-brand').then((m) => m.FormBrand), 
  },

  // Category
  { path: 'category', redirectTo: 'category/list', pathMatch: 'full' },
  {
    path: 'category/list',
    loadComponent: () =>
      import('./category/list-category/list-category').then(
        (m) => m.ListCategoryComponent
      ),
  },
  {
    path: 'category/new',
    loadComponent: () =>
      import('./category/form-category/form-category').then(
        (m) => m.FormCategoryComponent
      ),
  },
  {
    path: 'category/:id/edit',
    loadComponent: () =>
      import('./category/form-category/form-category').then(
        (m) => m.FormCategoryComponent
      ),
  },

  // Product
  {
    path: 'product',
    loadComponent: () =>
      import('./productos/lista-productos/lista-productos').then(
        (m) => m.GestionProductosComponent
      ),
  },
  {
    path: 'product/new',
    loadComponent: () =>
      import('./productos/form-producto/form-producto').then(
        (m) => m.FormProductComponent
      ),
  },

  {
    path: 'product/:id/edit',
    loadComponent: () =>
      import('./productos/form-producto/form-producto').then(
        (m) => m.FormProductComponent
      ),
  },

    
  // Parent Categories
  {
    path: 'category-parent',
    loadComponent: () =>
      import('./category-parent/category-parent').then(
        (m) => m.ParentCategoryComponent
      ),
  },
  {
    path: 'category-parent/new',
    loadComponent: () =>
      import('./category-parent/form-category-parent/form-category-parent').then(
        (m) => m.FormParentCategoryComponent
      ),
  },
  {
    path: 'category-parent/:id/edit',
    loadComponent: () =>
      import('./category-parent/form-category-parent/form-category-parent').then(
        (m) => m.FormParentCategoryComponent
      ),
  },
 

    // Settings
  {
    path: 'settings',
    loadComponent: () =>
      import('./setting/setting').then((m) => m.SettingsComponent),
  },

  // User

];