import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ActivityItem {
  icon: string;
  action: string;
  item: string;
  date: string;
  status: 'Completed' | 'Low Stock' | 'Draft';
}

@Component({
  selector: 'app-panel-control-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './panel_control_admin.html',
})
export class PanelControlAdminComponent {
  recentActivity: ActivityItem[] = [
    { icon: 'fa-pen', action: 'Updated Price', item: 'Oak Dining Table', date: '2 hrs ago', status: 'Completed' },
    { icon: 'fa-image', action: 'Added Images', item: 'Leather Sofa Set', date: '5 hrs ago', status: 'Completed' },
    { icon: 'fa-boxes-stacked', action: 'Stock Alert', item: 'Minimalist Nightstand', date: 'Yesterday', status: 'Low Stock' },
    { icon: 'fa-star', action: 'New Product', item: 'Ergonomic Office Chair', date: 'Yesterday', status: 'Draft' },
  ];
}