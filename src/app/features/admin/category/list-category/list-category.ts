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

export interface Categoria {
    id?: number;
    name?: string;
    nombre?: string;
    productos?: any[];
    subcategorias?: any[];
}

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
}