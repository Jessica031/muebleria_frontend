import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { MessageService } from 'primeng/api';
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
export class FormProductComponent implements OnInit, OnDestroy {
  private fb = inject(NonNullableFormBuilder);
  private router = inject(Router);
  private productService = inject(ProductService);

  private route = inject(ActivatedRoute);
  private messageService = inject(MessageService);

  isEditMode = false;
  previewUrl: string | null = null;
  showDebug = false;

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

    const idEnUrl = this.route.snapshot.paramMap.get('id');
    if (!idEnUrl) {
      this.productService.limpiarProductEditar();
    }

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

  // Al salir del formulario (guardar, cancelar o ir a otra página) se borra el producto en edición
  ngOnDestroy(): void {
    this.productService.limpiarProductEditar();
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
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Producto actualizado',
            detail: `"${productData.nombre}" se guardó correctamente`,
            life: 3000,
          });
          this.router.navigate(['/admin/dashboard/product']);
        },
        error: () => this.mostrarError('No se pudo actualizar el producto'),
      });
    } else {
      this.productService.guardarProduct(productData).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Producto creado',
            detail: `"${productData.nombre}" se agregó al catálogo`,
            life: 3000,
          });
          this.router.navigate(['/admin/dashboard/product']);
        },
        error: () => this.mostrarError('No se pudo crear el producto'),
      });
    }
  }

    private mostrarError(titulo: string): void {
    this.messageService.add({
      severity: 'error',
      summary: titulo,
      detail: 'Revisá los datos o intentá de nuevo en unos segundos',
      life: 4000,
    });
  }
}