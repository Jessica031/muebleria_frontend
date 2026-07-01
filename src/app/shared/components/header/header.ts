import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
 

 
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html'
})

export class HeaderComponent {
  user = {
    avatarUrl: 'assets/avatar.jpg'
  };
  currentYear = new Date().getFullYear();
 
}
 