import { Component, inject, OnInit } from '@angular/core';
import { Button } from "primeng/button";
import { InputTextModule } from 'primeng/inputtext';
import { Router } from "@angular/router";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { BrandService } from '../brand.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-form-brand',
  imports: [Button, InputTextModule, ReactiveFormsModule, JsonPipe],
  templateUrl: './form-brand.html',
  styles: ``,
})
export class FormBrand implements OnInit {
  private fb = inject(FormBuilder);
  private brandService = inject(BrandService);
  private router = inject(Router);
  private messageService = inject(MessageService);

  formBrand = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]]
  });

  ngOnInit() {
    if(this.brandService.brand_editar() != null){
      this.formBrand.patchValue({
        nombre: this.brandService.brand_editar()?.nombre
      })
    }
  }

  cancelar(){
    this.brandService.limpiarBrandEditar();
    this.router.navigate(['/admin/dashboard/list-brand']);
  }

    guardarBrand() {
    if (this.formBrand.invalid) return;

    const brand: any = this.formBrand.value;
    const brandAEditar = this.brandService.brand_editar();
    const esEdicion = brandAEditar != null && !!brandAEditar.id;

    const peticion = esEdicion
      ? this.brandService.actualizarBrand(brandAEditar!.id!, brand)
      : this.brandService.guardarBrand(brand);

    peticion.subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: esEdicion ? 'Marca actualizada' : 'Marca creada',
          detail: `"${brand.nombre}" se guardó correctamente`,
          life: 3000,
        });
        this.formBrand.reset();
        this.brandService.limpiarBrandEditar();
        this.router.navigate(['/admin/dashboard/list-brand']);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'No se pudo guardar la marca',
          // Laravel manda el motivo (ej: "The nombre has already been taken.")
          detail: err.error?.message ?? 'Intentá de nuevo en unos segundos',
          life: 4000,
        });
      },
    });
  }
}