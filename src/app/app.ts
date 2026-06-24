import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import {SidebarComponent} from './core/components/sidebar';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, SidebarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',

})
export class App {
  protected readonly title = signal('muebleria_backend');
}
