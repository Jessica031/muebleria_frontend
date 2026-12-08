import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';

import { AuthService } from '../../auth/auth.service';
import { CartItem, CartService } from '../servicios/cart.service';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink, CurrencyPipe, ButtonModule],
  templateUrl: './carrito.html',
})
export class Carrito {
  protected readonly cart = inject(CartService);
  protected readonly auth = inject(AuthService);
  private readonly messageService = inject(MessageService); // lo provee el PublicLayout

  protected readonly procesando = signal(false);
  protected readonly compraFinalizada = signal(false);
  protected readonly pedirLogin = signal(false);

  protected subtotal(item: CartItem): number {
    return Number(item.producto.precio) * item.cantidad;
  }

  protected sumar(item: CartItem): void {
    if (item.cantidad >= item.producto.stock) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Sin stock suficiente',
        detail: `Solo hay ${item.producto.stock} unidades de ${item.producto.nombre}`,
        life: 3000,
      });
      return;
    }
    this.cart.actualizarCantidad(item.producto.id!, item.cantidad + 1);
  }

  protected restar(item: CartItem): void {
    if (item.cantidad <= 1) return; // para sacarlo se usa el botón de eliminar
    this.cart.actualizarCantidad(item.producto.id!, item.cantidad - 1);
  }

  protected quitar(item: CartItem): void {
    if (!confirm(`¿Quitar "${item.producto.nombre}" del carrito?`)) return;

    this.cart.quitar(item.producto.id!);
    this.messageService.add({
      severity: 'info',
      summary: 'Producto eliminado',
      detail: item.producto.nombre,
      life: 2500,
    });
  }

  protected vaciar(): void {
    if (confirm('¿Vaciar todo el carrito?')) {
      this.cart.vaciar();
    }
  }

  protected finalizarCompra(): void {
    // Para comprar hay que estar logueado (el carrito se arma sin sesión)
    if (!this.auth.isLoggedIn()) {
      this.pedirLogin.set(true);
      return;
    }

    this.procesando.set(true);

    // Compra SIMULADA: cuando exista POST /api/pedidos en Laravel,
    // este setTimeout se reemplaza por la llamada al backend.
    setTimeout(() => {
      this.cart.vaciar();
      this.procesando.set(false);
      this.compraFinalizada.set(true);
    }, 1200);
  }
}