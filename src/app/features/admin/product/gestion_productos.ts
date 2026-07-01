import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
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
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './gestion_productos.html',
})
export class GestionProductosComponent {
  categories = ['Living Room', 'Bedroom', 'Dining', 'Storage'];

  filters = {
    category: '',
    status: '',
  };

  // TODO: reemplazar por datos reales desde un ProductService
  products: Product[] = [
    { id: 1, name: 'Minimalist White Shoe Cabinet', category: 'Storage', price: 129.99, stock: 45, image: 'assets/products/shoe-cabinet.jpg' },
    { id: 2, name: 'Modern Dark Wood Dresser', category: 'Bedroom', price: 349.0, stock: 12, image: 'assets/products/dresser.jpg' },
    { id: 3, name: 'Upholstered Dining Chair Pair', category: 'Dining', price: 189.5, stock: 28, image: 'assets/products/dining-chair.jpg' },
    { id: 4, name: 'Oak Side Table', category: 'Living Room', price: 85.0, stock: 0, image: 'assets/products/side-table.jpg' },
  ];

  pagination = {
    page: 1,
    pageSize: 10,
    total: 24,
    totalPages: 3,
    pages: [1, 2, 3],
    from: 1,
    to: 4,
  };

  get filteredProducts(): Product[] {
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
    this.pagination.page = 1;
    // TODO: si los datos vienen paginados desde el backend, disparar acá la nueva query
  }

  onEdit(product: Product): void {
    // TODO: navegar al formulario de edición o abrir modal, ej:
    // this.router.navigate(['/admin/product', product.id, 'edit']);
    console.log('Editar producto', product);
  }

  onDelete(product: Product): void {
    // TODO: confirmar y llamar al ProductService.delete(product.id)
    console.log('Eliminar producto', product);
  }

  onPrevPage(): void {
    if (this.pagination.page > 1) this.pagination.page--;
  }

  onNextPage(): void {
    if (this.pagination.page < this.pagination.totalPages) this.pagination.page++;
  }

  onGoToPage(page: number): void {
    this.pagination.page = page;
  }
}