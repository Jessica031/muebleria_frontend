import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse} from '@angular/common/http';
import {inject} from '@angular/core';
import {Router} from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environments';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const router = inject(Router);

  //Obtener token del sessionStorage
  const getToken = (): string | null => {
    try{
        return sessionStorage.getItem('authToken');
    } catch {
        return null;
    }
  };

  //Verificar si es una request a la authInterceptor
  // const isApiRequest = req.url.includes('railway.app/api/');
  const isApiRequest = req.url.includes(`${environment.apiURL}`);

  //URLS que no requieren token
  const publicEndpoints = [
    '/login',
    '/register',
  ];

  const isPublicEndpoint = publicEndpoints.some(endpoint => 
    req.url.includes(endpoint)
  );

  const token = getToken();

  //Si no es request a la API o es un endpoint público, continua sin token
  if (!isApiRequest || isPublicEndpoint) {
    return next(req);
  } 

  //Si es request a la Api pero no hay token 
  if (!token) {
    router.navigate(['/auth/login']);
    return throwError(() => new Error('No autorizado: Token no encontrado'));
  }

  //Clonar request y agregar headers de autorización
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  return next (authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        //Token expirado o inválido
        handleUnauthorized(router);

      } else if (error.status === 403) {
        //Acceso denegado
        console.log('Sin permisos');
      }
      return throwError(() => error);
    })
  );
};

function handleUnauthorized(router: Router): void {
  //Limpiar sessionStorage y redirigir al login
  sessionStorage.removeItem('authToken');
  sessionStorage.removeItem('user');
  sessionStorage.removeItem('userRole');
}
