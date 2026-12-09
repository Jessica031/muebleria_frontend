import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Brand } from '../../../core/models/brand.model';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  private httpClient = inject(HttpClient);

  private apiURL = 'http://127.0.0.1:8000/api/marcas';

  /** Header con el token del admin logueado (lo exige Laravel para crear/editar/borrar) */
  private headers() {
    return { Authorization: `Bearer ${localStorage.getItem('access_token')}` };
  }

  private _brand_editar = signal<Brand | null>(null);
  brand_editar = this._brand_editar.asReadonly();

  setBrandEditar(brand: Brand) {
    this._brand_editar.set(brand);
  }

  limpiarBrandEditar() {
    this._brand_editar.set(null);
  }

  obtenerBrands() {
    return this.httpClient.get<any>(this.apiURL);
  }

  guardarBrand(brand: Brand) {
    return this.httpClient.post<any>(this.apiURL, brand, { headers: this.headers() });
  }

  actualizarBrand(id: number, brand: Brand) {
    return this.httpClient.put<any>(`${this.apiURL}/${id}`, brand, { headers: this.headers() });
  }

  eliminarBrand(id: number) {
    return this.httpClient.delete<any>(`${this.apiURL}/${id}`, { headers: this.headers() });
  }

}

