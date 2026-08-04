import { RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FilterCategoryComponent } from '../filter-category/filter-category';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';


@Component({
    selector: 'app-list-category',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule, FilterCategoryComponent, TableModule, PaginatorModule, FormsModule, TagModule],
    templateUrl: './list-category.html'
})
export class ListCategoryComponent {
    categorias: Categoria[] = [];
}

// Temporary sample data to avoid undefined bindings in the template.
// Replace with real data from a service when available.
export interface Categoria {
    id?: number;
    name?: string;
    nombre?: string;
    productos?: any[];
}

// (placeholder data can be set on `categorias` when fetching from a service)
