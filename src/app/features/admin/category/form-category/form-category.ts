import { RouterLink, Router } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { Button } from "primeng/button";
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { Select } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { CategoryService } from '../category.service';
import { Categoria } from '../../../../core/models/category.model';
import { MessageService } from 'primeng/api';


@Component({
    selector: 'app-form-category',
    standalone: true,
    imports: [Button, InputTextModule, TextareaModule, Select, IconFieldModule, InputIconModule, RouterLink,
        ReactiveFormsModule, JsonPipe
    ],
    templateUrl: './form-category.html'
})
export class FormCategoryComponent {
    private fb = inject(FormBuilder);

    private categoriaService = inject(CategoryService);
    private router = inject(Router);
    private toastService = inject(MessageService);

    protected categoriasPadre = signal<Categoria[]>([]);


    //muestra el bloque de debug para desarrollo, se puede eliminar en produccion
    showDebug: boolean = true;

    formCategoryComponent = this.fb.group({
        nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
        categoria_madre_id: [null as number | null],
    });

    ngOnInit() {
        this.obtenerCategoriasPadre();

        if (this.categoriaService.categoria_editar() != null) {
            this.formCategoryComponent.patchValue({
                nombre: this.categoriaService.categoria_editar()?.nombre,
                categoria_madre_id: this.categoriaService.categoria_editar()?.categoria_madre_id ?? null
            });
        } else {
            this.formCategoryComponent.reset();
        }
    }

    obtenerCategoriasPadre() {
        this.categoriaService.obtenerCategoriasParaParents().subscribe(
            (data) => {
                const categoriaEditar = this.categoriaService.categoria_editar();

                // sirve para editar categoria madre, se filtra la categoria actual 
                //asi no la aparezca como aopcion de categoria madre
                if (categoriaEditar) {
                    const categoriasfiltradas = data.filter((categoria: Categoria) => categoria.id !== categoriaEditar.id);
                    this.categoriasPadre.set(categoriasfiltradas);
                } else {
                    this.categoriasPadre.set(data);
                }
            }
        );
    }

    guardarCategoria() {
        if (!this.formCategoryComponent.invalid) {
            let categoria: Categoria = {
                nombre: this.formCategoryComponent.value.nombre!,
                categoria_madre_id: this.formCategoryComponent.value.categoria_madre_id ? Number(this.formCategoryComponent.value.categoria_madre_id) : null
            }



            if (this.categoriaService.categoria_editar() == null) {
                this.categoriaService.guardarCategorias(categoria).subscribe(
                    (data) => {
                        this.toastService.add({ severity: 'success', summary: data.message });
                        this.finalizarGuardado();
                    }
                )
            } else {

                this.categoriaService.actualizarCategoria(categoria, this.categoriaService.categoria_editar()?.id!).subscribe(
                    (data) => {
                        this.toastService.add({ severity: 'success', summary: data.message });
                        this.finalizarGuardado();
                    }
                )
            }
        }
    }

    finalizarGuardado() {
        this.formCategoryComponent.reset();
        this.categoriaService.setCategoriaEditar(null);
        this.router.navigate(['/admin/dashboard/category/list']);
    }
}
