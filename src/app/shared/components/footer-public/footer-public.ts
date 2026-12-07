import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CatalogoService } from '../../../features/cliente/servicios/catalogo.service';

@Component({
  selector: 'app-public-footer',
  imports: [RouterLink],
  templateUrl: './footer-public.html',
})
export class PublicFooterComponent {
  protected madres = toSignal(inject(CatalogoService).getCategoriasMadre(), { initialValue: [] });
  protected anio = new Date().getFullYear();
}