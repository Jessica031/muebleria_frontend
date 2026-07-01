import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
 
interface FooterLink {
  label: string;
  route: string;
}
 
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
 

  //agregar los link 
  links: FooterLink[] = [
    { label: 'Soporte', route: '/soporte' },
    { label: 'Privacidad', route: '/privacidad' },
    { label: 'Términos', route: '/terminos' }
  ];
}
 