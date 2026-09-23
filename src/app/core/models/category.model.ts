export interface Categoria {
    id?: number;
    nombre?: string;
    productos?: any[];

    categoria_madre_id?: number | null; 
}
