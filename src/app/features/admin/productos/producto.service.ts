import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { map } from 'rxjs';
import { Producto } from '../../../core/models/producto.model';
import { Categoria } from '../../../core/models/category.model';
import { Brand } from '../../../core/models/brand.model';

type ApiCollection<T> = T[] | {
  data?: T[];
  categorias?: T[];
  marcas?: T[];
};

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private httpClient = inject(HttpClient);

  private apiURL = 'http://127.0.0.1:8000/api/productos';
  private apiURLCategorias = 'http://127.0.0.1:8000/api/categorias';
  private apiURLMarcas = 'http://127.0.0.1:8000/api/marcas';

  /** Header con el token del admin logueado (lo exige Laravel para crear/editar/borrar) */
  private headers() {
    return { Authorization: `Bearer ${localStorage.getItem('access_token')}` };
  }

  private _product_editar = signal<Producto | null>(null);
  product_editar = this._product_editar.asReadonly();

  setProductEditar(product: Producto) {
    this._product_editar.set(product);
  }

  limpiarProductEditar() {
    this._product_editar.set(null);
  }

  obtenerProducts() {
    return this.httpClient.get<any>(this.apiURL);
  }

  guardarProduct(product: Producto) {
    return this.httpClient.post<any>(this.apiURL, product, { headers: this.headers() });
  }

  actualizarProduct(id: number, product: Producto) {
    return this.httpClient.put<any>(`${this.apiURL}/${id}`, product, { headers: this.headers() });
  }

  eliminarProduct(id: number) {
    return this.httpClient.delete<any>(`${this.apiURL}/${id}`, { headers: this.headers() });
  }

  // categorias y marcas
  obtenerCategorias() {
    return this.httpClient.get<ApiCollection<Categoria>>(this.apiURLCategorias).pipe(
      map((response) => this.toArray(response, 'categorias'))
    );
  }

  obtenerMarcas() {
    return this.httpClient.get<ApiCollection<Brand>>(this.apiURLMarcas).pipe(
      map((response) => this.toArray(response, 'marcas'))
    );
  }

  private toArray<T>(response: ApiCollection<T>, key: 'categorias' | 'marcas'): T[] {
    if (Array.isArray(response)) {
      return response;
    }

    return response.data ?? response[key] ?? [];
  }
}