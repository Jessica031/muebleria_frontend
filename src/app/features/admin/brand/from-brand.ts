import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
 

@Component({
  selector: 'app-brand',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule],
  templateUrl: './form-brand.html'
})

export class FormBrandComponent {
}
