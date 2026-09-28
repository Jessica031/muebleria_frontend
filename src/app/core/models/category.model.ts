export interface Categoria {
    id?: number;
    nombre: string; // Es obligatorio para crear/editar
    categoria_madre_id?: number | null;
    
    // Relaciones traídas desde Laravel (with)
    madre?: Categoria | null;
    subcategorias?: Categoria[];
    productos?: any[];

    // Conteos traídos con withCount en Laravel
    productos_count?: number;
    subcategorias_count?: number;
    
    created_at?: string;
    updated_at?: string;
}