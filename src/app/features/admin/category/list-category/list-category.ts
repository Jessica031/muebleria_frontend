import { Router } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
//import para filtro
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

    //p' llamar a todas las categorias en el filtro
    private todasSubcategorias: Categoria[] = ([]);

    protected categorias = signal<Categoria[]>([]);

    ngOnInit() {
        this.obtenerCategorias();
    }

    obtenerCategorias() {
        this.categoriasService.obtenerCategorias().subscribe(
            (data: Categoria[]) => {
              // Filtra para mostrar solo las subcategorías (las que tienen categoría madre)
                const subcategorias = data.filter(c => c.categoria_madre_id !== null);
                
                // Guardamos el respaldo y actualizamos la señal
                this.todasSubcategorias = subcategorias;
                this.categorias.set(subcategorias);
            }
        );
    }

    // Método que recibe el término de búsqueda desde FilterCategoryComponent
    filtrarCategorias(busqueda: string) {
        const texto = busqueda.toLowerCase().trim();

        if (!texto) {
            this.categorias.set(this.todasSubcategorias);
        } else {
            const filtradas = this.todasSubcategorias.filter(c => 
                c.nombre.toLowerCase().includes(texto) || 
                (c.madre?.nombre && c.madre.nombre.toLowerCase().includes(texto))
            );
            this.categorias.set(filtradas);
        }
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
