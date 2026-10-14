import {Component, output, signal} from '@angular/core';
import {ButtonModule} from 'primeng/button';
import {FormsModule} from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';


@Component({
    selector: 'app-filter-category',
    standalone: true,
    imports: [ ButtonModule, FormsModule, IconFieldModule, InputIconModule, InputTextModule],    
    templateUrl: './filter-category.html'
})
export class FilterCategoryComponent {

    //texto del input
    protected textoBusqueda = signal<string>('')
 
    // Evento emisor hacia el componente ListCategory p filtrar la lista de categorias
    onFiltrar = output<string>();

    aplicarFiltro(valor: string) {
        this.textoBusqueda.set(valor);
        this.onFiltrar.emit(valor);
    }

    resetearFiltro() {
        this.textoBusqueda.set('');
        this.onFiltrar.emit('');
    }

}   
