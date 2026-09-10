import { Component, inject, OnInit } from '@angular/core';
import { CommonModule} from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import {JsonPipe} from '@angular/common';
import { InputText } from "primeng/inputtext";
import { TextareaModule } from 'primeng/textarea';
import { BrandService } from '../brand.service';

@Component({
  selector: 'app-brand',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, ReactiveFormsModule, JsonPipe, InputText, TextareaModule],
  templateUrl: './form-brand.html'
})


export class FormMarca implements OnInit {
private fb = inject(FormBuilder);
private route = inject(ActivatedRoute);
private router = inject(Router);
private brandService = inject(BrandService);

marcaId: number | null = null;
isEditMode = false;
errorMessage = '';
saving = false;

formMarca = this.fb.nonNullable.group({
  nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
  descripcion: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(150)]],
});

ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  this.marcaId = id ? Number(id) : null;
  this.isEditMode = this.marcaId !== null && Number.isFinite(this.marcaId);

  if (this.isEditMode && this.marcaId !== null) {
    this.brandService.obtenerMarca(this.marcaId).subscribe({
      next: (marca) => this.formMarca.patchValue({
        nombre: marca.nombre ?? marca.name ?? '',
        descripcion: marca.descripcion ?? '',
      }),
      error: (err) => {
        console.error('Error al obtener marca:', err);
        this.errorMessage = 'No se pudo cargar la marca.';
      },
    });
  }
}

guardarMarca() {
  if (this.formMarca.invalid || this.saving) {
    this.formMarca.markAllAsTouched();
    return;
  }

  this.saving = true;
  this.errorMessage = '';
  const request = this.isEditMode && this.marcaId !== null
    ? this.brandService.actualizarMarca(this.marcaId, this.formMarca.getRawValue())
    : this.brandService.guardarMarca(this.formMarca.getRawValue());

  request.subscribe({
    next: () => this.router.navigate(['/admin/dashboard/brand/list']),
    error: (err) => {
      console.error('Error al guardar marca:', err);
      this.errorMessage = 'No se pudo guardar la marca. Revisa la conexión con el backend.';
      this.saving = false;
    },
  });
}

cancelar() {
  this.router.navigate(['/admin/dashboard/brand/list']);
}
}


 


 

