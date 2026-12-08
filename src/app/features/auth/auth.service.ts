import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize, tap } from 'rxjs';
import { LoginResponse, RegisterResponse} from '../../core/models/auth.model';
import { environment } from '../../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private httpClient = inject(HttpClient);

  private apiURL = `${environment.apiURL}`;

  /** Token actual (arranca con lo que haya en localStorage para no perder la sesión al recargar) */
  private readonly token = signal<string | null>(localStorage.getItem('access_token'));

  /** true si hay sesión iniciada. Se usa como función: auth.isLoggedIn() */
  readonly isLoggedIn = computed(() => !!this.token());

  private readonly usuario = signal<LoginResponse['user'] | null>(this.leerUsuario());

  readonly nombreUsuario = computed(() => this.usuario()?.name ?? '');


  login(email: string, password: string) {
    return this.httpClient.post<LoginResponse>(`${this.apiURL}login`, {
      email,
      password,
    }).pipe(tap(response => {
      localStorage.setItem('access_token', response.access_token);
      localStorage.setItem('user_data', JSON.stringify(response.user));
      localStorage.setItem('role', response.role);
      this.token.set(response.access_token);
      this.usuario.set(response.user);
    }));
  }

 logout() {
  return this.httpClient.post<any>(`${this.apiURL}logout`, {}, {
    headers: { Authorization: `Bearer ${this.token()}` }
  }).pipe(
    finalize(() => this.limpiarSesion())
  );
}

  private limpiarSesion(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_data');
    localStorage.removeItem('role');
    this.token.set(null);
    this.usuario.set(null);
  }

  register(name: string, apellido: string, email: string, password: string) {
    return this.httpClient.post<RegisterResponse>(`${this.apiURL}register`, {
      name,
      apellido,
      email,
      password,
    })
  }

  private leerUsuario(): LoginResponse['user'] | null {
  const data = localStorage.getItem('user_data');
  return data ? JSON.parse(data) : null;
  }
}