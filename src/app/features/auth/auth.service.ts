import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { LoginResponse } from '../../core/models/auth.model';
import { environment } from '../../../enviromments/enviromments';
import { RegisterResponse } from '../../core/models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private httpClient = inject(HttpClient);

  private apiURL = `${environment.apiURL}`;

  login(email: string, password: string) {
    return this.httpClient.post<LoginResponse>(`${this.apiURL}login`, {
      email,
      password,
    }).pipe(tap(response => {
      localStorage.setItem('access_token', response.access_token);
      localStorage.setItem('user_data', JSON.stringify(response.user));
      localStorage.setItem('role', response.role);
    }));
  }

  logout() {
    return this.httpClient.post<any>(`${this.apiURL}logout`, {});
  }

  register(name: string, apellido: string, email: string, password: string) {
    return this.httpClient.post<RegisterResponse>(`${this.apiURL}register`, {
      name,
      apellido,
      email,
      password,
    })
  }
}