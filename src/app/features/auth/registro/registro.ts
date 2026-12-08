import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { AuthService } from './../auth.service';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MessageService } from 'primeng/api';
import { HttpErrorResponse } from '@angular/common/http';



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
    ButtonModule,
    RouterLink
],
  templateUrl: './registro.html'
})

export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(MessageService);

protected isLoading = signal(false); //para desactivar el boton de registro mientras se procesa la solicitud
 
formRegistro = this.fb.group({
  name : ['', [Validators.required, Validators.minLength(3)]],
  apellido: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  }); // Formulario de registro 

  //son comentarios para estudiar mios, no de la ia :) !!

  //validar antes de enviar el formulario
  register() {
    if (this.formRegistro.invalid) {
      this.formRegistro.markAllAsTouched(); // Marcar todos los campos como tocados para mostrar los errores de validación
      this.toastService.add({ severity: 'error', summary: 'Por favor, completa todos los campos.', life: 5000 });
      return; // Corta la ejecución si el formulario es inválido
    
    }

    this.isLoading.set(true); // Activar el indicador de carga

    //leer los valores del formulario

    let name = this.formRegistro.get('name')?.value;
    let apellido = this.formRegistro.get('apellido')?.value;
    let email = this.formRegistro.get('email')?.value;
    let password = this.formRegistro.get('password')?.value; //?.evita un eror si el campo es nulo 

//llamar al servicio de registro
this.authService.register(name!, apellido!, email!, password!).pipe(finalize(() => this.isLoading.set(false))) // Desactivar el indicador de carga al finalizar la solicitud
.subscribe({
  next: (response) => {
    this.toastService.add({ 
      severity: 'success', summary: 'response.message',
    detail: `Usuario registrado exitosamente como ${response.role}`, life: 5000 });
this.router.navigate(['/login']); // Redirigir al usuario a la página de inicio de sesión después del registro exitoso

  },
  error: (error: HttpErrorResponse) => {
    switch (error.status) {
      case 401:
        this.toastService.add({ severity: 'warn', summary: 'Error de registro', detail: error.error.message, life: 5000 });
        break;
      default:
        this.toastService.add({ severity: 'error', summary: 'Error de registro', detail: 'Ocurrió un error inesperado. Por favor, inténtalo de nuevo más tarde.', life: 5000 });
        break;
    }
  }

 
});
  }}

