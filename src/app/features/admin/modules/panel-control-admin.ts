import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';

interface ActivityItem {
  icon: string;
  action: string;
  item: string;
  date: string;
  status: 'Completado' | 'Stock Bajo' | 'Borrador';
}

@Component({
  selector: 'app-panel-control-admin',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule, ButtonModule, ProgressBarModule],
  templateUrl: './panel-control-admin.html',
})
export class PanelControlAdminComponent {
  storageUsage = 68;
  imageProcessingUsage = 10;

  recentActivity: ActivityItem[] = [
    { icon: 'fa-pen', action: 'Precio actualizado', item: 'Mesa de comedor de roble', date: 'Hace 2 hs', status: 'Completado' },
    { icon: 'fa-image', action: 'Imágenes agregadas', item: 'Juego de sofá de cuero', date: 'Hace 5 hs', status: 'Completado' },
    { icon: 'fa-boxes-stacked', action: 'Alerta de stock', item: 'Mesita de noche minimalista', date: 'Ayer', status: 'Stock Bajo' },
    { icon: 'fa-star', action: 'Nuevo producto', item: 'Silla de oficina ergonómica', date: 'Ayer', status: 'Borrador' },
  ];

  statusSeverity(status: ActivityItem['status']): 'success' | 'danger' | 'secondary' {
    switch (status) {
      case 'Completado':
        return 'success';
      case 'Stock Bajo':
        return 'danger';
      default:
        return 'secondary';
    }
  }
}