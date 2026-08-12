import { Routes } from '@angular/router';

export const PARENT_CATEGORY_ROUTES: Routes = [
  { path: '', pathMatch: 'full',
    loadComponent: () =>
      import('./category-parent').then((m) => m.ParentCategoryComponent),
  },

  // Crear
  {
    path: 'new',
    loadComponent: () =>
      import('./form-category-parent/form-category-parent').then(
        (m) => m.FormParentCategoryComponent
      ),
  },

  // Editar (mismo componente que crear, distinto :id)
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./form-category-parent/form-category-parent').then(
        (m) => m.FormParentCategoryComponent
      ),
  },
];