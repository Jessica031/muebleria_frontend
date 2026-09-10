
import { RouterModule, RouterLink, Router } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';

import { BrandService } from '../brand.service';

export interface Marca {
    id?: number;
    name?: string;
    nombre?: string;
    descripcion?: string;
    productos?: any[];
}

@Component({
    selector: 'app-list-brand',
    standalone: true,
    imports: [CommonModule, RouterModule, RouterLink, ButtonModule,
        // FilterBrandComponent, 
        TableModule, PaginatorModule, FormsModule, TagModule],
    templateUrl: './list-brand.html'
})
export class ListBrandComponent {

    private marcasService = inject(BrandService);
    private router = inject(Router);

    protected marcas = signal<Marca[]>([]);

    ngOnInit() {
        this.obtenerMarcas();
    }

    obtenerMarcas() {
        this.marcasService.obtenerMarcas().subscribe({
            next: (data) => {
                this.marcas.set(data);
            },
            error: (err) => {
                console.error('Error al obtener marcas:', err);
            }
        });
    }

    editarMarca(marca: Marca) {
        this.marcasService.setMarcaEditar(marca);
        this.router.navigate(['/admin/dashboard/brand', marca.id, 'edit']);
    }

    eliminarMarca(marca: Marca) {
        if (!marca.id || !confirm(`¿Eliminar la marca "${marca.name || marca.nombre || '-'}"?`)) {
            return;
        }

        this.marcasService.eliminarMarca(marca.id).subscribe({
            next: () => this.obtenerMarcas(),
            error: (err) => console.error('Error al eliminar marca:', err),
        });
    }
}