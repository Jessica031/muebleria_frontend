import { RouterModule, Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';

import { ProductService } from '../producto.service'; 
import { Producto } from '../../../../core/models/producto.model';
import { Categoria } from '../../../../core/models/category.model';
import { Brand } from '../../../../core/models/brand.model';

@Component({
  selector: 'app-form-product',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ButtonModule,
    SelectModule,
    InputNumberModule,
    ReactiveFormsModule,
    InputText,
    Textarea,
  ],
  templateUrl: './form-producto.html',
})
export class FormProductComponent implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private router = inject(Router);
  private productService = inject(ProductService);

  isEditMode = false;
  previewUrl: string | null = null;
  showDebug = true;

  // 1. Inicialización directa del formulario
  formProduct = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    descripcion: ['', [Validators.minLength(10)]], 
    categoria_id: [null as number | null, Validators.required], 
    marca_id: [null as number | null, Validators.required],
    estado: ['Activo', Validators.required], 
    precio: [null as number | null, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    url_imagen: [''],
  });

  // 2. Opciones para los selects
  categoriasOptions: Categoria[] = [];
  marcasOptions: Brand[] = [];

  estadoOptions = [
    { label: 'Activo', value: 'Activo' },
    { label: 'Inactivo', value: 'Inactivo' },
  ];

  // 3. UN SOLO ngOnInit que se encarga de revisar si estamos editando
  ngOnInit(): void {
    this.productService.obtenerCategorias().subscribe((categorias) => {
      this.categoriasOptions = categorias.filter(c => c.categoria_madre_id !== null && c.categoria_madre_id !== undefined);
    });
    this.productService.obtenerMarcas().subscribe((marcas) => {
      this.marcasOptions = marcas;
    });

    const productAEditar = this.productService.product_editar();
    
    if (productAEditar != null) {
      this.isEditMode = true;
      this.formProduct.patchValue({
        nombre: productAEditar.nombre,
        descripcion: productAEditar.descripcion ?? '',
        categoria_id: productAEditar.categoria_id,
        marca_id: productAEditar.marca_id,
        estado: productAEditar.estado,
        precio: productAEditar.precio,
        stock: productAEditar.stock,
        url_imagen: productAEditar.url_imagen ?? '',
      });
      this.previewUrl = productAEditar.url_imagen || null;
    }
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => (this.previewUrl = reader.result as string);
    reader.readAsDataURL(file);
  }

  onSave(): void {
    if (this.formProduct.invalid) {
      this.formProduct.markAllAsTouched();
      return;
    }

    const productData = this.formProduct.getRawValue() as Producto;
    const productAEditar = this.productService.product_editar();

    if (this.isEditMode && productAEditar?.id) {
      this.productService.actualizarProduct(productAEditar.id, productData).subscribe({
        next: (data) => {
          alert('Producto actualizado');
          this.router.navigate(['/admin/dashboard/product']);
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.productService.guardarProduct(productData).subscribe({
        next: (data) => {
          alert('Producto creado');
          this.router.navigate(['/admin/dashboard/product']);
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }
}