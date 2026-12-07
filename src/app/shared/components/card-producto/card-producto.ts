import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { Producto } from '../../../core/models/producto.model';

@Component({
  selector: 'app-card-producto',
  imports: [RouterLink, CurrencyPipe, ButtonModule],
  templateUrl: './card-producto.html',
})
export class CardProducto {
  readonly producto = input.required<Producto>();
  readonly agregar = output<Producto>();

  /** A partir de cuántas unidades mostramos "¡Últimas unidades!" */
  protected readonly stockBajo = 3;
}
