import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import {
  User,
  LoginCredentials,
  RegisterCredentials,
  AuthResponse,
  TokenPayload
} from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class Authentication {

  private http = inject(HttpClient);
  private readonly tokenKey = 'travlr-token';

  private token = signal<string | null>(
    localStorage.getItem(this.tokenKey)
  );

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      '/api/login',
      credentials
    ).pipe(
      tap(response => this.saveToken(response.token))
    );
  }

  register(credentials: RegisterCredentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      '/api/register',
      credentials
    ).pipe(
      tap(response => this.saveToken(response.token))
    );
  }

  private saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
    this.token.set(token);
  }

  getToken(): string | null {
    return this.token();
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.token.set(null);
  }

  private getPayload(): TokenPayload | null {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    try {
      const parts = token.split('.');

      if (parts.length !== 3) {
        return null;
      }

      const base64 = parts[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const bytes = Uint8Array.from(
        atob(base64),
        character => character.charCodeAt(0)
      );

      return JSON.parse(
        new TextDecoder().decode(bytes)
      ) as TokenPayload;

    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    const payload = this.getPayload();

    return payload !== null &&
      typeof payload.exp === 'number' &&
      payload.exp > Date.now() / 1000;
  }

  getCurrentUser(): User | null {
    const payload = this.getPayload();

    if (!payload || !this.isLoggedIn()) {
      return null;
    }

    return {
      name: payload.name,
      email: payload.email
    };
  }
}