import { Component, inject } from '@angular/core';
import { CommonModule} from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormBuilder, ReactiveFormsModule, } from '@angular/forms';
import {FormGroup } from '@angular/forms';
import {JsonPipe} from '@angular/common';
@Component({
  selector: 'app-brand',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, ReactiveFormsModule, CommonModule, JsonPipe ],
  templateUrl: './form-brand.html'
})


export class FormMarca {
private fb = inject(FormBuilder)

formMarca = this.fb.group({
nombre: [''], 
descripcion: [''],

});
}


 


 

