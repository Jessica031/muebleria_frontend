export interface Product {
    id?: number;
    nombre: string;
    descripcion?: string; 
    precio: number;
    stock: number;
    url_imagen?: string;
    estado: string; 
    categoria_id: number; 
    marca_id: number;     
}