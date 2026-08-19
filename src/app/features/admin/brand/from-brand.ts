import { Component, inject } from '@angular/core';
import { CommonModule} from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import {JsonPipe} from '@angular/common';
import { InputText } from "primeng/inputtext";
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-brand',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, ReactiveFormsModule, JsonPipe, InputText, TextareaModule],
  templateUrl: './form-brand.html'
})


export class FormMarca {
private fb = inject(FormBuilder)

formMarca = this.fb.group({
  nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
  descripcion: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(150)]],
});
}


 


 

