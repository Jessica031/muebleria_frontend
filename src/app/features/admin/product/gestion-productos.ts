import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

interface Producto {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
}

@Component({
  selector: 'app-gestion-productos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    CurrencyPipe,
    TableModule,
    SelectModule,
    ButtonModule,
    TagModule,
  ],
  templateUrl: './gestion-productos.html',
})
export class GestionProductosComponent {
  private router = inject(Router);

  categoryOptions = [
    { label: 'Living Room', value: 'Living Room' },
    { label: 'Dormitorio', value: 'Bedroom' },
    { label: 'Comedor', value: 'Dining' },
    { label: 'Almacenamiento', value: 'Storage' },
  ];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Borrador', value: 'draft' },
    { label: 'Sin stock', value: 'out_of_stock' },
  ];

  filters = {
    category: '',
    status: '',
  };

  // TODO: reemplazar por datos reales desde un ProductService
  products: Producto[] = [
    { id: 1, name: 'Ropero minimalista blanco', category: 'Storage', price: 129.99, stock: 45, image: 'assets/products/shoe-cabinet.jpg' },
    { id: 2, name: 'Cómoda moderna de madera oscura', category: 'Bedroom', price: 349.0, stock: 12, image: 'assets/products/dresser.jpg' },
    { id: 3, name: 'Par de sillas de comedor tapizadas', category: 'Dining', price: 189.5, stock: 28, image: 'assets/products/dining-chair.jpg' },
    { id: 4, name: 'Mesa lateral de roble', category: 'Living Room', price: 85.0, stock: 0, image: 'assets/products/side-table.jpg' },
  ];

  get filteredProducts(): Producto[] {
    return this.products.filter((p) => {
      const matchesCategory = !this.filters.category || p.category === this.filters.category;
      const matchesStatus =
        !this.filters.status ||
        (this.filters.status === 'active' && p.stock > 0) ||
        (this.filters.status === 'out_of_stock' && p.stock === 0);
      return matchesCategory && matchesStatus;
    });
  }

  onFilterChange(): void {
    // TODO: si los datos vienen paginados desde el backend, disparar acá la nueva query
  }

  onEdit(product: Producto): void {
    this.router.navigate(['/admin/product', product.id, 'edit']);
  }

  onDelete(product: Producto): void {
    // TODO: confirmar y llamar al ProductService.delete(product.id)
    console.log('Eliminar producto', product);
  }
}