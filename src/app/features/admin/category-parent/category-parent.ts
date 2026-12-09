import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, Routes } from '@angular/router';
import { CategoryService } from '../category/category.service';
import { Categoria } from '../../../core/models/category.model';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';


type ParentCategory = Categoria;

@Component({
  selector: 'app-category-parent',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category-parent.html',
})

export class ParentCategoryComponent {
  private categoryService = inject(CategoryService);
  private router = inject(Router);

  private confirmationService = inject(ConfirmationService);
  private toastService = inject(MessageService);

  protected parentCategories = signal<ParentCategory[]>([]);

  ngOnInit() {
    this.cargarCategoriasMadres();
  }

  cargarCategoriasMadres() {
    this.categoryService.obtenerCategoriasParaParents().subscribe({
      next: (data: Categoria[]) => {
        this.parentCategories.set(data);
      },
      error: (err) => {
        console.error('Error al cargar categorias madres', err);
      }
    });
  }

  editarCategoria(categoria: Categoria): void {
    this.categoryService.setCategoriaEditar(categoria);
    this.router.navigate(['/admin/dashboard/category-parent', categoria.id, 'edit'])
  }

  eliminarCategoria(categoria_id: number) {
    this.confirmationService.confirm({
      acceptButtonProps: { label: 'Sí, eliminar', severity: 'danger' },
      rejectButtonProps: { label: 'Cancelar', severity: 'secondary', outlined: true },
      message: '¿Estás seguro de eliminar la categoria madre?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.categoryService.eliminarCategoria(categoria_id).subscribe(
          (data) => {
            this.toastService.add({
              severity: 'success',
              summary: 'Éxito',
              detail: 'Categoría madre eliminada correctamente'
            });
            this.cargarCategoriasMadres(); // Recargar el listado
          },
        )
      }
    });
  }
}

export const PARENT_CATEGORY_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./category-parent').then((m) => m.ParentCategoryComponent),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./form-category-parent/form-category-parent').then(
        (m) => m.FormParentCategoryComponent
      ),
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./form-category-parent/form-category-parent').then(
        (m) => m.FormParentCategoryComponent
      ),
  },
];
