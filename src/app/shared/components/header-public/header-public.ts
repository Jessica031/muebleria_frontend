import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ButtonModule } from 'primeng/button';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { CartService } from '../../../features/cliente/servicios/cart.service';
import { CatalogoService } from '../../../features/cliente/servicios/catalogo.service';
import { AuthService } from '../../../features/auth/auth.service';

@Component({
  selector: 'app-public-header',
  imports: [RouterLink, RouterLinkActive, ButtonModule, OverlayBadgeModule],
  templateUrl: './header-public.html',
})
export class PublicHeaderComponent {
  protected cart = inject(CartService);
  protected auth = inject(AuthService);
  private router = inject(Router);

  protected madres = toSignal(inject(CatalogoService).getCategoriasMadre(), { initialValue: [] });
  protected menuAbierto = signal(false);

  toggleMenu(): void {
    this.menuAbierto.update(v => !v);
  }

  salir(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}