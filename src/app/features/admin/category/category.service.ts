import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Categoria } from '../../../core/models/category.model';
import { environment } from '../../../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private httpClient = inject(HttpClient);

  private apiURL = `${environment.apiURL}categorias`;

  /** Header con el token del admin logueado (lo exige Laravel para crear/editar/borrar) */
  private headers() {
    return { Authorization: `Bearer ${localStorage.getItem('access_token')}` };
  }

  private _categoria_editar = signal<Categoria | null>(null);
  categoria_editar = this._categoria_editar.asReadonly();

  setCategoriaEditar(categoria: Categoria | null) {
    this._categoria_editar.set(categoria);
  }

  obtenerCategorias() {
    return this.httpClient.get<any>(this.apiURL);
  }

  obtenerCategoriasParaParents() {
    return this.httpClient.get<any>(`${this.apiURL}/madres`)
  }

  guardarCategorias(categoria: Categoria) {
    return this.httpClient.post<any>(this.apiURL, categoria, { headers: this.headers() });

  }

  actualizarCategoria(categoria: Categoria, id_categoria: number) {
    return this.httpClient.put<any>(`${this.apiURL}/${id_categoria}`, categoria, { headers: this.headers() });
  }


  eliminarCategoria(id_categoria: number) {
    return this.httpClient.delete<any>(`${this.apiURL}/${id_categoria}`, { headers: this.headers() });
  }
}

