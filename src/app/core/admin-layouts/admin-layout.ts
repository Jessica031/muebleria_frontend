import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
 
import { SidebarComponent } from '../components/siderbar/sidebar';
import { HeaderComponent } from '../../shared/components/header/header';
import { FooterComponent } from '../../shared/components/footer/footer';
 
@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent, FooterComponent],
  templateUrl: './admin-layout.html',
})
export class AdminLayoutComponent {}
 