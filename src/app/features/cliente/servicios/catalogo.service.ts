import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { environment } from '../../../../environments/environments';
import { FiltrosCatalogo, Paginado } from '../../../core/models/catalogo.model';
import { Categoria } from '../../../core/models/category.model';
import { Producto } from '../../../core/models/producto.model';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly http = inject(HttpClient);
  private readonly apiURL = `${environment.apiURL}/catalogo`;

  /**
   * CU-GP-C-001 / 002 / 004.
   * El backend SIEMPRE filtra estado = 'Activo' y stock > 0;
   * acá solo mandamos los filtros que eligió el cliente.
   */
  getProductos(filtros: FiltrosCatalogo): Observable<Paginado<Producto>> {
    let params = new HttpParams()
      .set('page', filtros.page)
      .set('per_page', filtros.perPage)
      .set('orden', filtros.orden);

    if (filtros.categoriaId !== null) params = params.set('categoria_id', filtros.categoriaId);
    if (filtros.q) params = params.set('q', filtros.q);
    if (filtros.precioMin !== null) params = params.set('precio_min', filtros.precioMin);
    if (filtros.precioMax !== null) params = params.set('precio_max', filtros.precioMax);

    return this.http.get<Paginado<Producto>>(`${this.apiURL}/productos`, { params });
  }

  /**
   * CU-GP-C-003. Devuelve el producto aunque tenga stock 0
   * (para poder mostrar "Agotado" si se entra por URL directa).
   */
  getProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiURL}/productos/${id}`);
  }

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.apiURL}/categorias`);
  }

  /** Categorías madre (las que no tienen categoria_madre_id): Comedor, Dormitorio, … */
  getCategoriasMadre(): Observable<Categoria[]> {
    return this.getCategorias().pipe(map((cats) => cats.filter((c) => !c.categoria_madre_id)));
  }
}