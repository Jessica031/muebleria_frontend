import { Component, inject, signal, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { BrandService } from '../brand.service';
import { Brand } from '../../../../core/models/brand.model';

@Component({
  selector: 'app-list-brand',
  imports: [ButtonModule, TableModule, SkeletonModule, TagModule, RouterLink], 
  templateUrl: './list-brand.html',
  styles: ``,
})
export class ListBrand implements OnInit {
  private brandService = inject(BrandService);
  private router = inject(Router);

  protected brands = signal<Brand[]>([]);

  ngOnInit() {
    this.obtenerBrands();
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
    if(confirm('¿Estás seguro de que deseas eliminar esta marca?')) {
      this.brandService.eliminarBrand(id).subscribe(() => {
        this.obtenerBrands(); 
      });
    }
  }
}