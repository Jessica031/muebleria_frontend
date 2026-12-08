import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { CartService } from '../../../features/cliente/servicios/cart.service';
import { CatalogoService } from '../../../features/cliente/servicios/catalogo.service';
import { AuthService } from '../../../features/auth/auth.service';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-public-header',
  imports: [
    FormsModule,
    RouterLink,
    RouterLinkActive,
    ButtonModule,
    InputTextModule,
    OverlayBadgeModule,
  ],
  templateUrl: './header-public.html',
})
export class PublicHeaderComponent {
  protected cart = inject(CartService);
  protected auth = inject(AuthService);
  private router = inject(Router);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  protected madres = toSignal(
    inject(CatalogoService).getCategoriasMadre().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );
  protected menuAbierto = signal(false);

  /** Texto del buscador */
  protected termino = signal('');

  toggleMenu(): void {
    this.menuAbierto.update(v => !v);
  }

  buscar(): void {
    const q = this.termino().trim();
    this.router.navigate(['/catalogo'], { queryParams: q ? { q } : {} });
    this.termino.set('');
    this.menuAbierto.set(false);
  }

  salir(): void {
    this.confirmationService.confirm({
      header: 'Cerrar sesión',
      message: '¿Querés cerrar tu sesión? Tu carrito queda guardado.',
      icon: 'pi pi-sign-out',
      acceptButtonProps: { label: 'Sí, salir', severity: 'danger' },
      rejectButtonProps: { label: 'Cancelar', severity: 'secondary', outlined: true },
      accept: () => {
        // Guardamos el nombre "ANTES" de cerrar sesión, xq despues se borra
        const nombre = this.auth.nombreUsuario();

        this.auth.logout().subscribe({
          complete: () => this.despedir(nombre),
          error: () => this.despedir(nombre),
        });
      },
    });
  }

  private despedir(nombre: string): void {
    this.messageService.add({
      severity: 'info',
      summary: nombre ? `¡Hasta pronto, ${nombre}!` : '¡Hasta pronto!',
      detail: 'Cerraste sesión correctamente.',
      life: 3000,
    });
    this.router.navigate(['/']);
  }
}