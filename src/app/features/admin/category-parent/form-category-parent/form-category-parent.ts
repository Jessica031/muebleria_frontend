import { RouterLink, Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { CategoryService } from '../../category/category.service';
import { Categoria } from '../../../../core/models/category.model';
import { MessageService } from 'primeng/api';

@Component({
    selector: 'app-form-category-parent',
    standalone: true,
    imports: [ButtonModule, InputTextModule, RouterLink, ReactiveFormsModule, JsonPipe],
    templateUrl: './form-category-parent.html'
})
export class FormParentCategoryComponent implements OnInit {
    private fb = inject(FormBuilder);
    protected categoriaService = inject(CategoryService);
    private router = inject(Router);
    private toastService = inject(MessageService);

    showDebug: boolean = true;

    // nombre del campo padre
    formCategoryComponent = this.fb.group({
        nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    });

    ngOnInit() {
        if (this.categoriaService.categoria_editar() != null) {
            this.formCategoryComponent.patchValue({
                nombre: this.categoriaService.categoria_editar()?.nombre
            });
        } else {
            this.formCategoryComponent.reset();
        }
    }

    guardarCategoria() {
        if (!this.formCategoryComponent.invalid) {
            let categoria: Categoria = {
                nombre: this.formCategoryComponent.value.nombre!,
                categoria_madre_id: null // Forzamos null para garantizar que se cree como categoría padre
            };

            if (this.categoriaService.categoria_editar() == null) {
                this.categoriaService.guardarCategorias(categoria).subscribe(
                    (data) => {
                        this.toastService.add({ severity: 'success', summary: data.message });
                        this.finalizarGuardado();
                    }
                );
            } else {
                this.categoriaService.actualizarCategoria(categoria, this.categoriaService.categoria_editar()?.id!).subscribe(
                    (data) => {
                        this.toastService.add({ severity: 'success', summary: data.message });
                        this.finalizarGuardado();
                    }
                );
            }
        }
    }

    finalizarGuardado() {
        this.formCategoryComponent.reset();
        this.categoriaService.setCategoriaEditar(null); // Limpia el estado del servicio
        this.router.navigate(['/admin/dashboard/category-parent']);
    }

    cancelar() {
        this.formCategoryComponent.reset();
        //si estaba editando, limpiar el estado del servicio para que no quede la categoria en memoria
        this.categoriaService.setCategoriaEditar(null); // Limpia el estado del servicio
        this.router.navigate(['/admin/dashboard/category-parent']);
    }
}