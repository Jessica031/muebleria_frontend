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

  private _product_editar = signal<Producto | null>(null);
  product_editar = this._product_editar.asReadonly();

  setProductEditar(product: Producto) {
    this._product_editar.set(product);
  }

  obtenerProducts() {
    return this.httpClient.get<any>(this.apiURL);
  }

  guardarProduct(product: Producto) {
    return this.httpClient.post<any>(this.apiURL, product);
  }

  actualizarProduct(id: number, product: Producto) {
    return this.httpClient.put<any>(`${this.apiURL}/${id}`, product);
  }

  eliminarProduct(id: number) {
    return this.httpClient.delete<any>(`${this.apiURL}/${id}`);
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