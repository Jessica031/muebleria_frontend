import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Auth } from '../../core/models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private httpClient = inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/api/login';

  login(auth: Auth): Observable<any> {
    return this.httpClient.post<any>(this.apiUrl, auth);
  }
}