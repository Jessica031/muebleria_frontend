import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Routes } from '@angular/router';

interface ParentCategory {
  id: string;
  name: string;
  description: string;
  subcategoryCount: number;
  image: string;
}

@Component({
  selector: 'app-category-parent',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category-parent.html',
})

export class ParentCategoryComponent {
  parentCategories: ParentCategory[] = [
    {
      id: '1',
      name: 'Living Room',
      description:
        'Sofás, sillones, mesas de centro y muebles de entretenimiento diseñados para espacios de reunión.',
      subcategoryCount: 12,
      image: 'assets/parent-categories/living-room.jpg',
    },
    {
      id: '2',
      name: 'Comedor',
      description:
        'Mesas de comedor, sillas, aparadores y banquetas para experiencias gastronómicas formales y casuales.',
      subcategoryCount: 8,
      image: 'assets/parent-categories/dining.jpg',
    },
    {
      id: '3',
      name: 'Dormitorio',
      description:
        'Camas, colchones, mesas de noche, cómodas y roperos para el santuario personal.',
      subcategoryCount: 15,
      image: 'assets/parent-categories/bedroom.jpg',
    },
    {
      id: '4',
      name: 'Home Office',
      description: 'Escritorios, sillas ergonómicas y estanterías pensadas para el trabajo desde casa.',
      subcategoryCount: 6,
      image: 'assets/parent-categories/home-office.jpg',
    },
  ];
}

export const PARENT_CATEGORY_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./category-parent').then((m) => m.ParentCategoryComponent),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./form-category-parent/form-category-parent').then(
        (m) => m.FormParentCategoryComponent
      ),
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./form-category-parent/form-category-parent').then(
        (m) => m.FormParentCategoryComponent
      ),
  },
];
