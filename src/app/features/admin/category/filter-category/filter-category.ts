import {RouterModule} from '@angular/router';
import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ButtonModule} from 'primeng/button';
import {FormsModule} from '@angular/forms';
import {SelectModule} from 'primeng/select';
import { FloatLabelModule } from 'primeng/floatlabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';


@Component({
    selector: 'app-filter-category',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule, FormsModule, SelectModule, FloatLabelModule, IconFieldModule, InputIconModule, InputTextModule],    
    templateUrl: './filter-category.html'
})
export class FilterCategoryComponent {
}   
