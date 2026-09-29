import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';

// Servicios 
import { CategoryService } from '../category/category.service';
import { BrandService } from '../brand/brand.service';
import { ProductService } from '../productos/producto.service'; 

// Modelos
import { Categoria } from './../../../core/models/category.model';
import { Brand } from './../../../core/models/brand.model';
import { Producto } from './../../../core/models/producto.model';

@Component({
  selector: 'app-panel-control-admin',
  standalone: true,
  imports: [
    CommonModule, 
    TableModule, 
    TagModule, 
    ButtonModule, 
    ProgressBarModule, 
    CurrencyPipe
  ],
  templateUrl: './panel-control-admin.html'
})
export class PanelControlAdminComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private brandService = inject(BrandService);
  private productService = inject(ProductService);
  private router = inject(Router);

  // Métricas para las tarjetas superiores
  totalProductos = signal<number>(0);
  totalMarcas = signal<number>(0);
  totalCategorias = signal<number>(0);

  // Lista de ultimos productos registrados para la tabla del resumen
  ultimosProductos = signal<Producto[]>([]);

  // Estatico: Indicadores visuales de estado
  storageUsage: number = 38;
  imageProcessingUsage: number = 0;

  ngOnInit(): void {
    this.cargarMetricasDashboard();
  }

  cargarMetricasDashboard(): void {
    // Obtener Total de Categorías
    this.categoryService.obtenerCategorias().subscribe({
      next: (data: Categoria[]) => this.totalCategorias.set(data.length),
      error: (err) => console.error('Error al cargar categorías:', err)
    });

    // Obtener Total de Marcas desde BrandService
    this.brandService.obtenerBrands().subscribe({
      next: (data: Brand[]) => this.totalMarcas.set(data.length),
      error: (err) => console.error('Error al cargar marcas:', err)
    });

    // Obtener Total de Productos y los ultimos 5 p el listado desde ProductService
    this.productService.obtenerProducts().subscribe({
      next: (data: Producto[]) => {
        this.totalProductos.set(data.length);
        // se ven los últimos 5 productos creados o actualizados para el resumen
        this.ultimosProductos.set(data.slice(-5).reverse());
      },
      error: (err) => console.error('Error al cargar productos:', err)
    });
  }

  // Navegacion rapida
  irAGestionProductos(): void {
    this.router.navigate(['/admin/dashboard/product']);
  }

  editarProducto(producto: Producto): void {
    this.productService.setProductEditar(producto);
    this.router.navigate(['/admin/dashboard/product', producto.id, 'edit']);
  }

  nuevoProducto(): void {
    this.router.navigate(['/admin/dashboard/product/new']);
  }
}