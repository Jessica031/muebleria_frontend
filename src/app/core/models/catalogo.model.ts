/** Tipos propios del catálogo del cliente. Producto y Categoria se reutilizan de sus modelos. */

/** Forma de la respuesta de ->paginate() de Laravel */
export interface Paginado<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export type OrdenCatalogo = 'recientes' | 'precio_asc' | 'precio_desc' | 'nombre_asc';

export interface FiltrosCatalogo {
  page: number;
  perPage: number;
  orden: OrdenCatalogo;
  categoriaId: number | null;
  marcaId: number | null;
  q: string;
  precioMin: number | null;
  precioMax: number | null;
}