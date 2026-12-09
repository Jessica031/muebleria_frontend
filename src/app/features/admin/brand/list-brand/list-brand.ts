import { Component, inject, signal, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { BrandService } from '../brand.service';
import { Brand } from '../../../../core/models/brand.model';
import { ConfirmationService, FilterService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-list-brand',
  imports: [ButtonModule, TableModule, SkeletonModule, TagModule], 
  templateUrl: './list-brand.html',
  styles: ``,
})
export class ListBrand implements OnInit {
  private brandService = inject(BrandService);
  private router = inject(Router);
  private filterService = inject(FilterService);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  protected brands = signal<Brand[]>([]);

  matchModeOptions = [
    { label: 'Contiene', value: 'contains' },
    { label: 'Comienza con', value: 'startsWith' },
    { label: 'Igual (Exacto)', value: 'custom-equals' }
  ];

  ngOnInit() {
    this.obtenerBrands();

    this.filterService.register('custom-equals', (value: any, filter: any): boolean => {
      if (filter === undefined || filter === null || filter.trim() === '') {
        return true;
      }
      if (value === undefined || value === null) {
        return false;
      }
      return value.toString().toLowerCase() === filter.toString().toLowerCase();
    });
  }
  
  obtenerBrands() {
    this.brandService.obtenerBrands().subscribe(
      (data) => {
        this.brands.set(data);
      }
    )
  }

  editarBrand(brand: Brand){
    this.brandService.setBrandEditar(brand);
    this.router.navigate(['/admin/dashboard/form-brand']);
  }

  nuevaBrand(){
    this.brandService.limpiarBrandEditar();
    this.router.navigate(['/admin/dashboard/form-brand']);
  }

    eliminarBrand(id: number) {
    this.confirmationService.confirm({
      header: 'Eliminar marca',
      message: '¿Seguro que querés eliminar esta marca? Esta acción no se puede deshacer.',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonProps: { label: 'Sí, eliminar', severity: 'danger' },
      rejectButtonProps: { label: 'Cancelar', severity: 'secondary', outlined: true },
      accept: () => {
        this.brandService.eliminarBrand(id).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Marca eliminada', life: 3000 });
            this.obtenerBrands();
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'No se pudo eliminar la marca',
              detail: 'Puede que tenga productos asociados',
              life: 4000,
            });
          },
        });
      },
    });
  }
}