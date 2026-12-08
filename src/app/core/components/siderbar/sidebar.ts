import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { AuthService } from '../../../features/auth/auth.service';

interface NavItem {
  icon: string; 
  label: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, RippleModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html'
})
export class SidebarComponent {

    private router = inject(Router);
    private authService = inject(AuthService);

  logoUrl =
    'https://lh3.googleusercontent.com/aida/AP1WRLvAICwuD1q3r_fGPeOpI4ifu__TySsb1KYG8khg28LL-WzE_sKpKwsXoQnfqY-69RHsfiXG4wouEV4K7rXVrQiZJXxv-pcWvI4MG6npJg-8xshn1lV8l38NQGVQe7F44mYP6n45mawHxRKLBdBjFN2W8DUl4frfRMe3mpOR1pE07In5P2Nf6CLmFZkYTCHNvopLH7_YxYh1SurBnkUp7VgacYq9QVkTy9x0mQM4Z1aKDlHEhpzuEw2xRzWr';

  mainNavItems: NavItem[] = [
    { icon: 'fa-solid fa-gauge-high', label: 'Panel de Control', route: '/admin/dashboard/panel-control' },
    { icon: 'fa-solid fa-box-open', label: 'Products', route: '/admin/dashboard/product' },
    { icon: 'fa-solid fa-copyright', label: 'Brands', route: '/admin/dashboard/list-brand' },
    { icon: 'fa-solid fa-tags', label: 'Categories', route: '/admin/dashboard/category' },
    { icon: 'fa-solid fa-folder-tree', label: 'Parent Categories', route: '/admin/dashboard/category-parent' }
  ];

  bottomNavItems: NavItem[] = [
    { icon: 'fa-solid fa-gear', label: 'Configuracion', route: '/admin/dashboard/settings' }
  ];

  onNewProduct(): void {
    this.router.navigate(['/admin/dashboard/product/new']);
  }

   onLogout(): void {
    if (!confirm('¿Querés cerrar sesión?')) return;

    // subscribe es obligatorio: sin él la petición no se envía y no se limpia la sesión
    this.authService.logout().subscribe({
      complete: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login']), 
    });
  }
}