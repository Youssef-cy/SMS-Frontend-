import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

export interface TokenPayload {
  sub: string;
  userId: number;
  role: string;
  iat: number;
  exp: number;
}

const TOKEN_KEY = 'token';
const ROLE_KEY = 'role';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  saveSession(token: string, role: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(ROLE_KEY, role);
  }

  saveToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  saveRole(role: string): void {
    localStorage.setItem(ROLE_KEY, role);
  }

  clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
  }

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  get role(): string | null {
    return localStorage.getItem(ROLE_KEY);
  }

  getEmail(): string | null {
    const token = this.token;
    if (!token) {
      return null;
    }

    try {
      const decoded = jwtDecode<TokenPayload>(token);
      return decoded.sub;
    } catch {
      return null;
    }
  }
}
