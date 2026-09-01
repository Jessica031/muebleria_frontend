import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from "primeng/inputtext";
import { Textarea } from "primeng/textarea";
import { CategoryService } from '../category.service';


@Component({
    selector: 'app-form-category',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule, SelectModule, ReactiveFormsModule,
        JsonPipe, InputText, Textarea],
    templateUrl: './form-category.html'
})
export class FormCategoryComponent {
    private fb = inject(FormBuilder);
    private route = inject(ActivatedRoute);
    private router = inject(Router);

    private categoriaService = inject(CategoryService);
    
    isEditMode: boolean = false;
    categoryId: string | null = null;

    //muestra el bloque de debug para desarrollo, se puede eliminar en produccion
    showDebug: boolean = true;

    formCategoryComponent = this.fb.group({
        nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
        // description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(150)]],
        //categoriaPadre: ['', Validators.required],
        imageFile: [null as File | null],
    });

    guardarCategoria(){
        if(!this.formCategoryComponent.invalid){
        const categoria: any = this.formCategoryComponent.value;


        this.categoriaService.guardarCategorias(categoria).subscribe(
            (data)=>{
                alert(data.message);
                this.formCategoryComponent.reset();
            }
        )
    }
    }

    // categoriaPadreOptions = [
    //     { label: 'Living Room', value: '1' },
    //     { label: 'Comedor', value: '2' },
    //     { label: 'Dormitorio', value: '3' },
    //     { label: 'Home Office', value: '4' },
    // ];


    //  ngOnInit(): void {
    //     this.categoryId = this.route.snapshot.paramMap.get('id');
    //     this.isEditMode = !!this.categoryId;

    //      if (this.isEditMode) {
    //      }

    //  }

     ngOnInit() {
        if(this.categoriaService.categoria_editar() != null){
            this.formCategoryComponent.patchValue({
                nombre: this.categoriaService.categoria_editar()?.nombre
            })
        }
     }

}

