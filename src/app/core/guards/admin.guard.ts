import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../features/auth/auth.service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // 1. Sin sesión? al login
  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  // 2. Con sesión pero no es admin va a la tienda
  const rol = localStorage.getItem('role');
  if (rol !== 'Administrador') { 
    return router.createUrlTree(['/']);
  }

  // 3. Es admin? puede pasar
  return true;
};