import { Injectable, inject } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { signal } from '@angular/core';
import { Categoria} from '../../../core/models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private httpClient= inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/api/categorias';

  private _categoria_editar = signal<Categoria | null>(null);
  categoria_editar = this._categoria_editar.asReadonly();

  setCategoriaEditar(categoria: Categoria){
    this._categoria_editar.set(categoria);
  }

  obtenerCategorias() {
    return this.httpClient.get<any>(this.apiUrl);
  }
  
  guardarCategorias(categoria: any){
    return this.httpClient.post<any>(this.apiUrl, categoria);

  }

  eliminarCategoria(id: number | undefined) {
    return this.httpClient.delete<any>(`${this.apiUrl}/${id}`)
}
}