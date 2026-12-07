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

  protected madres = toSignal(
    inject(CatalogoService).getCategoriasMadre().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );
  protected menuAbierto = signal(false);

  /** Texto del buscador (CU-GP-C-004) */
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
    // subscribe es obligatorio: sin él la petición no se envía y la sesión no se limpia
    this.auth.logout().subscribe({
      complete: () => this.router.navigate(['/']),
      error: () => this.router.navigate(['/']), // igual se limpia la sesión (finalize en AuthService)
    });
  }
}