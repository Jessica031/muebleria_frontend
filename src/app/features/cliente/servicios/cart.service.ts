import { Injectable, computed, effect, signal } from '@angular/core';
import { Producto } from '../../../core/models/producto.model';

export interface CartItem {
  producto: Producto;
  cantidad: number;
}
const STORAGE_KEY = 'dhd_carrito';

/**
 * Carrito del cliente. Se guarda en localStorage, así se puede armar
 * sin estar logueado y loguearse recién al comprar.
 */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.cargar());

  readonly items = this._items.asReadonly();
  readonly cantidadTotal = computed(() =>
    this._items().reduce((acc, i) => acc + i.cantidad, 0)
  );
  readonly total = computed(() =>
    this._items().reduce((acc, i) => acc + i.cantidad * Number(i.producto.precio), 0)
  );
  readonly vacio = computed(() => this._items().length === 0);

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items()));
      } catch {
        /* si falla el storage, el carrito sigue en memoria */
      }
    });
  }

  /** Devuelve false si no hay stock suficiente. */
  agregar(producto: Producto, cantidad = 1): boolean {
    if (!producto.id) return false;
    const actual = this.cantidadDe(producto.id);
    if (actual + cantidad > producto.stock) return false;

    this._items.update(items => {
      const existe = items.find(i => i.producto.id === producto.id);
      return existe
        ? items.map(i =>
            i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + cantidad } : i
          )
        : [...items, { producto, cantidad }];
    });
    return true;
  }

  actualizarCantidad(productoId: number, cantidad: number): void {
    if (cantidad <= 0) {
      this.quitar(productoId);
      return;
    }
    this._items.update(items =>
      items.map(i =>
        i.producto.id === productoId
          ? { ...i, cantidad: Math.min(cantidad, i.producto.stock) }
          : i
      )
    );
  }

  quitar(productoId: number): void {
    this._items.update(items => items.filter(i => i.producto.id !== productoId));
  }

  vaciar(): void {
    this._items.set([]);
  }

  cantidadDe(productoId: number): number {
    return this._items().find(i => i.producto.id === productoId)?.cantidad ?? 0;
  }

  private cargar(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }
}