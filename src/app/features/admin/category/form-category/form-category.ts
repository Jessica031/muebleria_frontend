import { RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';

@Component({
    selector: 'app-category',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule, SelectModule],
    templateUrl: './form-category.html'
})
export class FormCategoryComponent {
    
}
