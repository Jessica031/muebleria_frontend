import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { FilterService } from 'primeng/api';

import { Producto } from '../../../../core/models/producto.model';
import { ProductService } from '../producto.service'; 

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
  templateUrl: './lista-productos.html',
})
export class GestionProductosComponent implements OnInit {
  onFilterChange(): void {
  }

  private productService = inject(ProductService);
  private router = inject(Router);
  private filterService = inject(FilterService);

  protected products = signal<Producto[]>([]);

   /* categoryOptions = [
    { label: 'Living Room', value: 'Living Room' },
    { label: 'Dormitorio', value: 'Bedroom' }
  ]; 
  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ]; */
  filters = { category: '', status: '' };

  matchModeOptions = [
    { label: 'Contiene', value: 'contains' },
    { label: 'Comienza con', value: 'startsWith' },
    { label: 'Igual (Exacto)', value: 'custom-equals' }
  ];

  ngOnInit() {
    this.obtenerProducts();

    this.filterService.register('custom-equals', (value: any, filter: any): boolean => {
      if (filter === undefined || filter === null || filter.trim() === '') {
        return true;
      }
      if (value === undefined || value === null) {
        return false;
      }
      return value.toString().toLowerCase() === filter.toString().toLowerCase();
    });
  }

  obtenerProducts() {
    this.productService.obtenerProducts().subscribe(
      (data) => {
        this.products.set(data);
      }
    )
  }

  onEdit(product: Producto): void {
    this.productService.setProductEditar(product);
    
    this.router.navigate(['/admin/dashboard/product', product.id, 'edit']);
  }

  onDelete(product: Producto): void {
    if(confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      this.productService.eliminarProduct(product.id!).subscribe(() => {
        this.obtenerProducts(); 
      });
    }
  }
}