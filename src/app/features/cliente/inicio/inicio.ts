import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { ToastModule } from 'primeng/toast';

import { CardProducto } from '../../../shared/components/card-producto/card-producto';
import { Producto } from '../../../core/models/producto.model';
import { CartService } from '../servicios/cart.service';
import { CatalogoService } from '../servicios/catalogo.service';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, ButtonModule, SkeletonModule, ToastModule, CardProducto],
  providers: [MessageService], // sacalo si ya tenés MessageService global en app.config
  templateUrl: './inicio.html',
})
export class Inicio {
  private readonly catalogoService = inject(CatalogoService);
  private readonly cartService = inject(CartService);
  private readonly messageService = inject(MessageService);

  protected readonly beneficios = [
    { icono: 'pi pi-credit-card', texto: '12 cuotas sin interés' },
    { icono: 'pi pi-wallet', texto: '40% OFF efectivo o transferencia' },
    { icono: 'pi pi-truck', texto: 'Envíos a todo el país' },
  ];

  protected readonly motivos = [
    {
      icono: 'pi pi-star',
      titulo: 'Calidad que se nota',
      texto: 'Materiales nobles y terminaciones cuidadas en cada pieza.',
    },
    {
      icono: 'pi pi-truck',
      titulo: 'Envíos a todo el país',
      texto: 'Llevamos tus muebles hasta la puerta de tu casa.',
    },
    {
      icono: 'pi pi-credit-card',
      titulo: 'Pagá como quieras',
      texto: 'Hasta 12 cuotas sin interés o 40% OFF en efectivo.',
    },
    {
      icono: 'pi pi-comments',
      titulo: 'Te asesoramos',
      texto: 'Te ayudamos a elegir lo ideal para tu espacio.',
    },
  ];

  /** Categorías madre (Comedor, Dormitorio, …) → cada una lleva al catálogo filtrado */
  protected readonly categoriasMadre = toSignal(
    this.catalogoService.getCategoriasMadre().pipe(catchError(() => of([]))),
    { initialValue: null },
  );

  /** Los 8 productos más nuevos (activos y con stock, lo filtra el backend) */
  protected readonly novedades = toSignal(
    this.catalogoService
      .getProductos({
        page: 1,
        perPage: 12,
        orden: 'recientes',
        categoriaId: null,
        marcaId: null,
        q: '',
        precioMin: null,
        precioMax: null,
      })
      .pipe(
        map((res) => res.data.slice(0, 8)),
        catchError(() => of([] as Producto[])),
      ),
    { initialValue: null },
  );

  protected readonly cargandoNovedades = computed(() => this.novedades() === null);

  /** Ícono según el nombre de la categoría (primeicons no tiene muebles, usamos los más cercanos) */
  protected iconoCategoria(nombre: string): string {
    const n = nombre.toLowerCase();
    if (n.includes('cocina') || n.includes('bar')) return 'pi pi-shop';
    if (n.includes('comedor')) return 'pi pi-users';
    if (n.includes('infantil') || n.includes('juvenil')) return 'pi pi-face-smile';
    if (n.includes('dormitorio')) return 'pi pi-moon';
    if (n.includes('jardín') || n.includes('jardin') || n.includes('exterior')) return 'pi pi-sun';
    if (n.includes('oficina') || n.includes('trabajo')) return 'pi pi-briefcase';
    if (n.includes('recibidor') || n.includes('pasillo')) return 'pi pi-key';
    if (n.includes('salón') || n.includes('salon') || n.includes('estar') || n.includes('living')) return 'pi pi-home';
    return 'pi pi-th-large';
  }

  protected agregarAlCarrito(producto: Producto): void {
    const ok = this.cartService.agregar(producto);
    this.messageService.add(
      ok
        ? { severity: 'success', summary: 'Agregado al carrito', detail: producto.nombre, life: 2500 }
        : {
            severity: 'warn',
            summary: 'Sin stock suficiente',
            detail: `Ya tenés en el carrito todas las unidades de ${producto.nombre}`,
            life: 3500,
          },
    );
  }
}