import {inject, Injectable} from '@angular/core';
import {AuthApiService} from '@core/api/auth-api.service';
import { LoginRequest } from "@features/auth/models/login-request.model";
import { RegisterRequest } from "@features/auth/models/register-request.model";
import { User } from "@features/auth/models/user.model";
import {map, Observable} from "rxjs";
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import {AuthResponse} from '@features/auth/models/auth-response.model';
import {TokenService} from '@core/auth/token.service';

@Injectable({
  providedIn: 'root',
})
export class HttpAuthApiService extends AuthApiService {
    private readonly http = inject(HttpClient);
    private readonly tokenService = inject(TokenService);
    private readonly baseUrl = `${environment.apiBaseUrl}/auth`;

  override login(request: LoginRequest): Observable<User> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, request)
      .pipe(
        map((response) => {
          this.tokenService.save(response.token, response.user);
          return response.user;
        })
      );
  }

  override register(request: RegisterRequest): Observable<User> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, request)
      .pipe(
        map((response) => {
          this.tokenService.save(response.token, response.user);
          return response.user;
        })
      );
  }
  override logout(): Observable<void> {
      return this.http.post<void>(`${this.baseUrl}/logout`, null);
  }

}
