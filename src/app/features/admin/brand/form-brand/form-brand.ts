import { Component, inject, OnInit } from '@angular/core';
import { Button } from "primeng/button";
import { InputTextModule } from 'primeng/inputtext';
import { Router } from "@angular/router";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { BrandService } from '../brand.service';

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
    if(!this.formBrand.invalid) {
      const brand: any = this.formBrand.value;
      const brandAEditar = this.brandService.brand_editar();

      if (brandAEditar != null && brandAEditar.id) {
        
        this.brandService.actualizarBrand(brandAEditar.id, brand).subscribe(
          (data) => {
            alert(data.message);
            this.formBrand.reset();
            this.brandService.limpiarBrandEditar();
            this.router.navigate(['/admin/dashboard/list-brand']);
          }
        )

      } else {
        this.brandService.guardarBrand(brand).subscribe(
          (data)=> {
            alert(data.message);
            this.formBrand.reset();
            this.brandService.limpiarBrandEditar();
            this.router.navigate(['/admin/dashboard/list-brand']);
          }
        )
      }
    }
  }
}