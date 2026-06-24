import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

interface NavItem {
  icon: string; 
  label: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, RippleModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  logoUrl =
    'https://lh3.googleusercontent.com/aida/AP1WRLvAICwuD1q3r_fGPeOpI4ifu__TySsb1KYG8khg28LL-WzE_sKpKwsXoQnfqY-69RHsfiXG4wouEV4K7rXVrQiZJXxv-pcWvI4MG6npJg-8xshn1lV8l38NQGVQe7F44mYP6n45mawHxRKLBdBjFN2W8DUl4frfRMe3mpOR1pE07In5P2Nf6CLmFZkYTCHNvopLH7_YxYh1SurBnkUp7VgacYq9QVkTy9x0mQM4Z1aKDlHEhpzuEw2xRzWr';

  mainNavItems: NavItem[] = [
    { icon: 'pi pi-th-large', label: 'Dashboard', route: '/dashboard' },
    { icon: 'pi pi-inbox', label: 'Products', route: '/products' },
    { icon: 'pi pi-verified', label: 'Brands', route: '/brands' },
    { icon: 'pi pi-tags', label: 'Categories', route: '/categories' },
    { icon: 'pi pi-sitemap', label: 'Parent Categories', route: '/parent-categories' }
  ];

  bottomNavItems: NavItem[] = [
    { icon: 'pi pi-cog', label: 'Settings', route: '/settings' }
  ];

  onNewProduct(): void {
    // Emití un evento o navegá según lo necesites
    console.log('New product clicked');
  }

  onLogout(): void {
    // Lógica de logout (auth service, redirección, etc.)
    console.log('Logout clicked');
  }
}