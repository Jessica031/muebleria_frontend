import { RouterModule, RouterLink } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FilterCategoryComponent } from '../filter-category/filter-category';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';

export interface Categoria {
    id?: number;
    name?: string;
    nombre?: string;
    productos?: any[];
}

@Component({
    selector: 'app-list-category',
    standalone: true,
    imports: [CommonModule, RouterModule, RouterLink, ButtonModule,
        FilterCategoryComponent, TableModule, PaginatorModule, FormsModule, TagModule],
    templateUrl: './list-category.html'
})
export class ListCategoryComponent {
    // TODO: reemplazar por datos reales desde CategoryService
    categorias: Categoria[] = [
        { id: 1, name: 'Living Room', productos: new Array(12) },
        { id: 2, name: 'Comedor', productos: new Array(8) },
        { id: 3, name: 'Dormitorio', productos: new Array(15) },
        { id: 4, name: 'Home Office', productos: new Array(6) },
        { id: 5, name: 'Almacenamiento', productos: [] },
    ];

    onDelete(categoria: Categoria): void {
        console.log('Eliminar categoría', categoria);
    }
}