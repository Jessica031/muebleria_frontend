// brand.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { signal } from '@angular/core';
import { Marca } from './list-brand/list-brand';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  private httpClient = inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/api/marcas';

  private _marca_editar = signal<Marca | null>(null);
  marca_editar = this._marca_editar.asReadonly();

  setMarcaEditar(marca: Marca) {
    this._marca_editar.set(marca);
  }

  obtenerMarcas() {
    return this.httpClient.get<Marca[] | { data: Marca[] }>(this.apiUrl).pipe(
      map((response) => Array.isArray(response) ? response : response.data)
    );
  }

  obtenerMarca(id: number) {
    return this.httpClient.get<Marca | { data: Marca }>(`${this.apiUrl}/${id}`).pipe(
      map((response) => 'data' in response ? response.data : response)
    );
  }

  guardarMarca(marca: Partial<Marca>) {
    return this.httpClient.post<{ message?: string }>(this.apiUrl, marca);
  }

  actualizarMarca(id: number, marca: Partial<Marca>) {
    return this.httpClient.put<{ message?: string }>(`${this.apiUrl}/${id}`, marca);
  }

  eliminarMarca(id: number) {
    return this.httpClient.delete<{ message?: string }>(`${this.apiUrl}/${id}`);
  }
}