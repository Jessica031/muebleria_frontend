import { Router } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { SkeletonModule } from 'primeng/skeleton';
import { ButtonModule } from 'primeng/button';
import { FilterCategoryComponent } from '../filter-category/filter-category';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';

import { CategoryService } from '../category.service';
import { Categoria } from '../../../../core/models/category.model';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
    selector: 'app-list-category',
    standalone: true,
    imports: [ButtonModule,
        FilterCategoryComponent, TableModule, PaginatorModule, FormsModule, TagModule],
    templateUrl: './list-category.html'
})

export class ListCategoryComponent {

    private categoriasService = inject(CategoryService);

    private router = inject(Router);

    private confirmationService = inject(ConfirmationService);
    private toastService = inject(MessageService);

    protected categorias = signal<Categoria[]>([]);

    ngOnInit() {
        this.obtenerCategorias();
    }

    obtenerCategorias() {
        this.categoriasService.obtenerCategorias().subscribe(
            (data) => {
                this.categorias.set(data);
            }
        );
    }

     editarCategoria(categoria: Categoria) {
    this.categoriasService.setCategoriaEditar(categoria);
    this.router.navigate(['/admin/dashboard/category', categoria.id, 'edit']);
  }

    nuevaCategoria() {
    this.categoriasService.setCategoriaEditar(null);
    this.router.navigate(['/admin/dashboard/category/new']);
  }

  eliminarCategoria(categoria_id: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de eliminar la categoria?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.categoriasService.eliminarCategoria(categoria_id).subscribe(
          (data) => {
            this.obtenerCategorias();
            this.toastService.add({ severity: 'success', summary: 'Categoria eliminada' });
          }
        )
      }
    });
  }

}
