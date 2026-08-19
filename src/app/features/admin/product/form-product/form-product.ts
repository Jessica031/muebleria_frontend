import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';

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
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isEditMode = false;
  productId: string | null = null;
  previewUrl: string | null = null;

  // Muestra el bloque de debug (form.value / valid) — sacar antes de producción
  showDebug = true;

  formProduct = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(300)]],
    material: [''],
    color: [''],
    alto: [null as number | null],
    ancho: [null as number | null],
    profundidad: [null as number | null],
    categoriaId: ['', Validators.required],
    marcaId: [''],
    estado: ['active'],
    precio: [null as number | null, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    imageFile: [null as File | null],
  });

  // TODO: reemplazar por datos reales desde CategoryService / BrandService
  categoriaOptions = [
    { label: 'Living Room', value: '1' },
    { label: 'Comedor', value: '2' },
    { label: 'Dormitorio', value: '3' },
    { label: 'Home Office', value: '4' },
  ];

  marcaOptions = [
    { label: 'Sin marca', value: '' },
    { label: 'Maderas del Sur', value: '1' },
    { label: 'Nórdico Home', value: '2' },
  ];

  estadoOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Borrador', value: 'draft' },
    { label: 'Sin stock', value: 'out_of_stock' },
  ];

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.productId;

    if (this.isEditMode) {
      // TODO: this.productService.getById(this.productId).subscribe(prod => {
      //   this.formProduct.patchValue(prod);
      //   this.previewUrl = prod.imageUrl;
      // });
    }
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.formProduct.patchValue({ imageFile: file });

    const reader = new FileReader();
    reader.onload = () => (this.previewUrl = reader.result as string);
    reader.readAsDataURL(file);
  }

  onSave(): void {
    if (this.formProduct.invalid) {
      this.formProduct.markAllAsTouched();
      return;
    }

    // TODO: this.productService.save(this.formProduct.value) según isEditMode (create vs update)
    this.router.navigate(['/admin/product']);
  }
}