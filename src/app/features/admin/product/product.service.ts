import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Product } from '../../../core/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private httpClient = inject(HttpClient);

  private apiURL = 'http://127.0.0.1:8000/api/productos';

  private _product_editar = signal<Product | null>(null);
  product_editar = this._product_editar.asReadonly();

  setProductEditar(product: Product) {
    this._product_editar.set(product);
  }

  obtenerProducts() {
    return this.httpClient.get<any>(this.apiURL);
  }

  guardarProduct(product: Product) {
    return this.httpClient.post<any>(this.apiURL, product);
  }

  actualizarProduct(id: number, product: Product) {
    return this.httpClient.put<any>(`${this.apiURL}/${id}`, product);
  }

  eliminarProduct(id: number) {
    return this.httpClient.delete<any>(`${this.apiURL}/${id}`);
  }
}