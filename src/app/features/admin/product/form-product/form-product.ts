import { RouterModule, Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';

import { ProductService } from '../product.service'; 
import { Product } from '../../../../core/models/product.model';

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
    JsonPipe,
    InputText,
    Textarea,
  ],
  templateUrl: './form-product.html',
})
export class FormProductComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private productService = inject(ProductService); // Inyectamos el servicio real

  isEditMode = false;
  previewUrl: string | null = null;
  showDebug = true;

  formProduct = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    descripcion: ['', [Validators.minLength(10)]], 
    categoria_id: [null as number | null, Validators.required], 
    marca_id: [null as number | null, Validators.required],
    estado: ['Activo', Validators.required], 
    precio: [null as number | null, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
  });

  categoriaOptions = [
    { label: 'Living Room', value: 1 },
    { label: 'Comedor', value: 2 },
  ];

  marcaOptions = [
    { label: 'Maderas del Sur', value: 1 },
    { label: 'Nórdico Home', value: 2 },
  ];

  estadoOptions = [
    { label: 'Activo', value: 'Activo' },
    { label: 'Inactivo', value: 'Inactivo' },
  ];

  ngOnInit(): void {
    const productAEditar = this.productService.product_editar();
    
    if (productAEditar != null) {
      this.isEditMode = true;
      this.formProduct.patchValue({
        nombre: productAEditar.nombre,
        descripcion: productAEditar.descripcion,
        categoria_id: productAEditar.categoria_id,
        marca_id: productAEditar.marca_id,
        estado: productAEditar.estado,
        precio: productAEditar.precio,
        stock: productAEditar.stock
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

    const productData: any = this.formProduct.value;
    const productAEditar = this.productService.product_editar();

    if (this.isEditMode && productAEditar?.id) {
      this.productService.actualizarProduct(productAEditar.id, productData).subscribe((data) => {
          alert('Producto actualizado');
          this.router.navigate(['/admin/dashboard/product']);
      });
    } else {
      this.productService.guardarProduct(productData).subscribe((data) => {
          alert('Producto creado');
          this.router.navigate(['/admin/dashboard/product']);
      });
    }
  }
}