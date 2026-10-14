import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    InputTextModule, 
    PasswordModule, 
    SelectModule, 
    CheckboxModule, 
    ButtonModule
  ],
  templateUrl: './registro.html'
})
export class RegistroComponent {
  private fb = inject(FormBuilder);

  isSubmitting = signal<boolean>(false);

  roles = [
    { label: 'Gestor de Catálogo y Productos', value: 'gestor' },
    { label: 'Administrador General', value: 'admin' },
    { label: 'Editor de Contenido y Marcas', value: 'editor' },
    { label: 'Supervisor de Inventario', value: 'supervisor' }
  ];

  registerForm: FormGroup = this.fb.group({
    firstname: ['Clara', Validators.required],
    lastname: ['González', Validators.required],
    email: ['c.gonzalez@dreamhousedecor.com', [Validators.required, Validators.email]],
    role: ['gestor', Validators.required],
    password: ['12345678', [Validators.required, Validators.minLength(8)]],
    terms: [true, Validators.requiredTrue]
  });

  onSubmit() {
    if (this.registerForm.valid) {
      this.isSubmitting.set(true);
      // Lógica de registro
      setTimeout(() => {
        this.isSubmitting.set(false);
      }, 1500);
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}