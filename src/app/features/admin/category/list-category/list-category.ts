import { RouterModule, RouterLink, Router } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FilterCategoryComponent } from '../filter-category/filter-category';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';

import { CategoryService } from '../category.service';

import { Categoria } from '../../../../core/models/category.model';

@Component({
    selector: 'app-list-category',
    standalone: true,
    imports: [CommonModule, RouterModule, RouterLink, ButtonModule,
        FilterCategoryComponent, TableModule, PaginatorModule, FormsModule, TagModule],
    templateUrl: './list-category.html'
})

export class ListCategoryComponent {

    private categoriasService = inject(CategoryService);

    private router = inject(Router);

    protected categorias = signal<Categoria []>([]);

    ngOnInit() {
        this.obtenerCategorias();
    }

    // ngOnDestroy() {
    //     this.eliminarCategoria();
    // }

    obtenerCategorias() {
        this.categoriasService.obtenerCategorias().subscribe({
            next: (data) => {
                this.categorias.set(data);
            },
            error: (err) => {
                console.error('Error al obtener categorías:', err);
            }
        });
    }

    editarCategoria(categoria: Categoria) {
        this.categoriasService.setCategoriaEditar(categoria);
        this.router.navigate(['/admin/category/form-category', categoria.id]);
    }

    eliminarCategoria(categoria: Categoria) {
        if (confirm(`¿Está seguro de eliminar la categoría "${categoria.nombre}"?`)) {
            // Aquí puedes llamar a un método del servicio para eliminar la categoría
             this.categoriasService.eliminarCategoria(categoria.id).subscribe(() => {
            this.obtenerCategorias(); // Actualiza la lista después de eliminar
             });
            console.log(`Categoría eliminada: ${categoria.nombre}`);
        }
}
}
