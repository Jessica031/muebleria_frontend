import { Injectable, inject, signal } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { Categoria} from '../../../core/models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private httpClient= inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/api/categorias';

  private _categoria_editar = signal<Categoria | null>(null);
  categoria_editar = this._categoria_editar.asReadonly();

  setCategoriaEditar(categoria: Categoria | null) {
    this._categoria_editar.set(categoria);
  }

  obtenerCategorias() {
    return this.httpClient.get<any>(this.apiUrl);
  }
  
  obtenerCategoriasParaParents() {
    return this.httpClient.get<any>(`${this.apiUrl}/madres`)
  }

  guardarCategorias(categoria: Categoria) {
    return this.httpClient.post<any>(this.apiUrl, categoria);

  }

  actualizarCategoria(categoria: Categoria, id_categoria: number){
    return this.httpClient.put<any>(`${this.apiUrl}/${id_categoria}`, categoria);
  }


  eliminarCategoria(id_categoria: number){
    return this.httpClient.delete<any>(`${this.apiUrl}/${id_categoria}`);
  }
}

