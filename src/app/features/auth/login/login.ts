import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Button } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from '../auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, Button],
  templateUrl: './login.html'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(MessageService);
  private route = inject(ActivatedRoute);

  protected isLoading = signal(false);

  formLogin = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });


  iniciarSesion() {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      this.toastService.add({ severity: 'warn', summary: 'Por favor, rellena todos los campos', life: 5000 });
      return;
    }

    this.isLoading.set(true);

    let email = this.formLogin.get('email')?.value;
    let password = this.formLogin.get('password')?.value;

    this.authService.login(email!, password!).pipe(
      finalize(() => { this.isLoading.set(false) })
    ).subscribe({
      next: (response) => {
        this.toastService.add({
          severity: 'success', summary: response.message,
          detail: `Se ha iniciado sesión como ${response.role}`, life: 5000
        });
                if (response.role === 'Cliente') {
          // Si vino desde otra página (ej. el carrito), vuelve ahí; si no, al inicio
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
          this.router.navigateByUrl(returnUrl ?? '/');
        } else {
          this.router.navigate(['/admin/dashboard/panel-control']);
        }

      },
      error: (error: HttpErrorResponse) => {
        switch (error.status) {
          case 401:
            this.toastService.add({ severity: 'warn', summary: error.error.message, life: 5000 });
            break;
          default:
            this.toastService.add({ severity: 'error', summary: 'Error inesperado, intenta de nuevo', life: 5000 });
            break;
        }
      }
    });

  }
}