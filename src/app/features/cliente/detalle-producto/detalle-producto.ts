import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';

import { Producto } from '../../../core/models/producto.model';
import { CartService } from '../servicios/cart.service';
import { CatalogoService } from '../servicios/catalogo.service';

interface EstadoDetalle {
  cargando: boolean;
  producto: Producto | null;
  noEncontrado: boolean;
}

@Component({
  selector: 'app-detalle-producto',
  imports: [RouterLink, CurrencyPipe, ButtonModule, SkeletonModule, TagModule, ToastModule],
  providers: [MessageService],
  templateUrl: './detalle-producto.html',
})
export class DetalleProducto {
  private readonly route = inject(ActivatedRoute);
  private readonly catalogoService = inject(CatalogoService);
  private readonly cartService = inject(CartService);
  private readonly messageService = inject(MessageService);

  protected readonly stockBajo = 3;

  protected readonly estado = toSignal(
    this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) =>
        this.catalogoService.getProducto(id).pipe(
          map((producto): EstadoDetalle => ({ cargando: false, producto, noEncontrado: false })),
          catchError(() => of<EstadoDetalle>({ cargando: false, producto: null, noEncontrado: true })),
          startWith<EstadoDetalle>({ cargando: true, producto: null, noEncontrado: false }),
        ),
      ),
    ),
    { initialValue: { cargando: true, producto: null, noEncontrado: false } as EstadoDetalle },
  );

  protected readonly producto = computed(() => this.estado().producto);

  /** CU-GP-C-003 alternativo: si se agotó, se muestra igual pero sin poder agregar */
  protected readonly disponible = computed(() => {
    const p = this.producto();
    return !!p && p.estado === 'Activo' && p.stock > 0;
  });

  protected agregarAlCarrito(): void {
    const p = this.producto();
    if (!p || !this.disponible()) return;

    const ok = this.cartService.agregar(p);

    if (ok) {
      this.messageService.add({
        severity: 'success',
        summary: 'Agregado al carrito',
        detail: `${p.nombre} (${this.cartService.cantidadDe(p.id!)} en el carrito)`,
        life: 2500,
      });
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Sin stock suficiente',
        detail: `Ya tenés en el carrito las ${p.stock} unidades disponibles`,
        life: 3500,
      });
    }
  }
}