import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { BehaviorSubject, catchError, combineLatest, map, of, switchMap, tap } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SelectModule } from 'primeng/select';
import { SkeletonModule } from 'primeng/skeleton';
import { ToastModule } from 'primeng/toast';

import { CardProducto } from '../../../shared/components/card-producto/card-producto';
import { FiltrosCatalogo, OrdenCatalogo, Paginado } from '../../../core/models/catalogo.model';
import { Producto } from '../../../core/models/producto.model';
import { CartService } from '../servicios/cart.service';
import { CatalogoService } from '../servicios/catalogo.service';

const ORDENES: OrdenCatalogo[] = ['recientes', 'precio_asc', 'precio_desc', 'nombre_asc'];
const TAMANIOS_PAGINA = [12, 24, 48];

function numeroONull(valor: string | null): number | null {
  if (valor === null || valor.trim() === '') return null;
  const n = Number(valor);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

/** Los filtros viven en la URL (?categoria=2&q=mesa&page=3) → se pueden compartir y el "atrás" funciona */
function leerFiltros(params: ParamMap): FiltrosCatalogo {
  const orden = params.get('orden') as OrdenCatalogo;
  const perPage = Number(params.get('per_page'));


  return {
    page: Math.max(1, Math.floor(numeroONull(params.get('page')) ?? 1)),
    perPage: TAMANIOS_PAGINA.includes(perPage) ? perPage : TAMANIOS_PAGINA[0],
    orden: ORDENES.includes(orden) ? orden : 'recientes',
    categoriaId: numeroONull(params.get('categoria')),
    marcaId: numeroONull(params.get('marca')),
    q: (params.get('q') ?? '').trim(),
    precioMin: numeroONull(params.get('precio_min')),
    precioMax: numeroONull(params.get('precio_max')),
  };
}

@Component({
  selector: 'app-catalogo',
  imports: [
    FormsModule,
    CardProducto,
    ButtonModule,
    InputTextModule,
    PaginatorModule,
    SelectModule,
    SkeletonModule,
    ToastModule,
  ],
  providers: [MessageService],
  templateUrl: './catalogo.html',
})
export class Catalogo {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly catalogoService = inject(CatalogoService);
  private readonly cartService = inject(CartService);
  private readonly messageService = inject(MessageService);

  protected readonly opcionesOrden: { label: string; value: OrdenCatalogo }[] = [
    { label: 'Más nuevos', value: 'recientes' },
    { label: 'Precio: menor a mayor', value: 'precio_asc' },
    { label: 'Precio: mayor a menor', value: 'precio_desc' },
    { label: 'Nombre (A-Z)', value: 'nombre_asc' },
  ];
  protected readonly tamaniosPagina = TAMANIOS_PAGINA;

  // -----Estado ------
  private readonly filtros$ = this.route.queryParamMap.pipe(map(leerFiltros));
  private readonly recargar$ = new BehaviorSubject<void>(undefined);

  protected readonly filtros = toSignal(this.filtros$, { requireSync: true });
  protected readonly cargando = signal(true);
  protected readonly error = signal(false);

  protected readonly categorias = toSignal(
    this.catalogoService.getCategorias().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly marcas = toSignal(
    this.catalogoService.getMarcas().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  // CU-GP-C-001 paso 2: cada vez que cambian los filtros se consulta al backend
  private readonly resultado = toSignal(
    combineLatest([this.filtros$, this.recargar$]).pipe(
      tap(() => {
        this.cargando.set(true);
        this.error.set(false);
      }),
      switchMap(([filtros]) =>
        this.catalogoService.getProductos(filtros).pipe(
          catchError(() => {
            this.error.set(true);
            return of(null as Paginado<Producto> | null);
          }),
        ),
      ),
      tap(() => this.cargando.set(false)),
    ),
    { initialValue: null },
  );

  protected readonly productos = computed(() => this.resultado()?.data ?? []);
  protected readonly total = computed(() => this.resultado()?.total ?? 0);

  /** Categorías madre con sus subcategorías adentro, para el menú lateral */
  protected readonly arbolCategorias = computed(() => {
    const cats = this.categorias();
    return cats
      .filter((c) => !c.categoria_madre_id)
      .map((madre) => ({
        ...madre,
        hijas: cats.filter((c) => c.categoria_madre_id === madre.id),
      }));
  });

  protected readonly categoriaActual = computed(
    () => this.categorias().find((c) => c.id === this.filtros().categoriaId) ?? null,
  );

  protected readonly hayFiltroPrecio = computed(
    () => this.filtros().precioMin !== null || this.filtros().precioMax !== null,
  );

  protected readonly hayFiltros = computed(
    () =>
      this.filtros().categoriaId !== null ||
      this.filtros().marcaId !== null ||
      this.filtros().q !== '' ||
      this.hayFiltroPrecio(),
  );

  /** Mensaje según el flujo alternativo que corresponda */
  protected readonly mensajeVacio = computed(() => {
    const f = this.filtros();

    // CU-GP-C-004: Sin coincidencias
    if (f.q) return `No encontramos productos que coincidan con '${f.q}'`;
    // CU-GP-C-002: Filtro sin productos
    if (this.hayFiltroPrecio()) return 'No se encontraron Productos';
    // CU-GP-C-002: Categoría sin stock
    if (f.categoriaId !== null) {
      return `Actualmente no tenemos stock de productos en ${this.categoriaActual()?.nombre ?? 'esta categoría'}`;
    }
    // CU-GP-C-002: Marca sin stock
        if (f.marcaId !== null) return 'No hay productos disponibles de esta marca';
    // CU-GP-C-001: Catálogo vacío
    return 'Disculpa, no hay productos disponibles por el momento.';
  });

  // Inputs del formulario: arrancan con lo que hay en la URL y el usuario los puede editar
  protected readonly terminoBusqueda = linkedSignal(() => this.filtros().q);
  protected readonly precioMin = linkedSignal<number | null>(() => this.filtros().precioMin);
  protected readonly precioMax = linkedSignal<number | null>(() => this.filtros().precioMax);

  // ---------- Acciones ----------

  /** Actualiza la URL. null borra el parámetro. Cambiar un filtro vuelve a la página 1. */
  private actualizarUrl(cambios: Record<string, string | number | null>, volverAPagina1 = true): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: volverAPagina1 ? { ...cambios, page: null } : cambios,
      queryParamsHandling: 'merge',
    });
  }

  protected seleccionarCategoria(id: number | null): void {
    this.actualizarUrl({ categoria: id });
  }

  protected seleccionarMarca(id: number | null): void {
    this.actualizarUrl({ marca: id });
  }

  protected buscar(): void {
    this.actualizarUrl({ q: this.terminoBusqueda().trim() || null });
  }

  protected limpiarBusqueda(): void {
    this.terminoBusqueda.set('');
    this.actualizarUrl({ q: null });
  }

  protected cambiarOrden(orden: OrdenCatalogo): void {
    this.actualizarUrl({ orden: orden === 'recientes' ? null : orden });
  }

  protected aplicarPrecio(): void {
    let min = this.precioMin();
    let max = this.precioMax();
    // Si los cargó al revés, los damos vuelta
    if (min !== null && max !== null && min > max) [min, max] = [max, min];
    this.actualizarUrl({ precio_min: min, precio_max: max });
  }

  protected limpiarFiltros(): void {
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }

  protected cambiarPagina(evento: PaginatorState): void {
    const perPage = evento.rows ?? this.filtros().perPage;
    this.actualizarUrl(
      {
        page: (evento.page ?? 0) + 1,
        per_page: perPage === TAMANIOS_PAGINA[0] ? null : perPage,
      },
      false,
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected reintentar(): void {
    this.recargar$.next();
  }

  protected agregarAlCarrito(producto: Producto): void {
    const ok = this.cartService.agregar(producto);

    if (ok) {
      this.messageService.add({
        severity: 'success',
        summary: 'Agregado al carrito',
        detail: producto.nombre,
        life: 2500,
      });
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Sin stock suficiente',
        detail: `Ya tenés en el carrito todas las unidades disponibles de ${producto.nombre}`,
        life: 3500,
      });
    }
  }
}