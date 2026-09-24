import { Brand } from './brand.model';
import { Categoria } from './category.model'; 

export interface Producto {
  id?: number; 
  nombre: string;
  descripcion?: string | null; 
  precio: number;
  stock: number;
  url_imagen?: string | null;
  estado: 'Activo' | 'Inactivo'; 
  categoria_id: number;
  marca_id: number;

  
  categoria?: Categoria;
  marca?: Brand; 
}