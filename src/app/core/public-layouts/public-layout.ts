import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { PublicHeaderComponent } from '../../shared/components/header-public/header-public';
import { PublicFooterComponent } from '../../shared/components/footer-public/footer-public';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, ToastModule, PublicHeaderComponent, PublicFooterComponent],
  providers: [MessageService],
  templateUrl: './public-layout.html',
})
export class PublicLayoutComponent {}