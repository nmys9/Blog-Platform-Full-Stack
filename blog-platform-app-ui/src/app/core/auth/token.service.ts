import { Injectable } from '@angular/core';
import {User} from '@features/auth/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  private TOKEN_KEY = 'auth_token';
  private USER_KEY = 'auth_user';

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUser(): User | null {
    const json = localStorage.getItem(this.USER_KEY);
    if(!json) return null;
    try {
      return JSON.parse(json) as User;
    } catch {
      this.clear();
      return null;
    }
  }

  save(token: string, user: User):void {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  setUser(user: User):void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  clear(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  isTokenExpired(): boolean {
    const token = this.getToken();
    if(!token) return true;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expMs = payload.exp * 1000;
      return Date.now() >= expMs;
    } catch {
      return true;
    }
  }
}
