import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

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

  protected products = signal<Producto[]>([]);

  categoryOptions = [
    { label: 'Living Room', value: 'Living Room' },
    { label: 'Dormitorio', value: 'Bedroom' }
  ];
  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];
  filters = { category: '', status: '' };

  ngOnInit() {
    this.obtenerProducts();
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