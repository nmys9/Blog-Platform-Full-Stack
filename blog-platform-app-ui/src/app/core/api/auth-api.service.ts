import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {LoginRequest} from '@features/auth/models/login-request.model';
import {User} from '@features/auth/models/user.model';
import {RegisterRequest} from '@features/auth/models/register-request.model';

@Injectable({
  providedIn: 'root',
})
export abstract class AuthApiService {
  abstract login(request: LoginRequest): Observable<User>;
  abstract register(request: RegisterRequest): Observable<User>;
  abstract logout(): Observable<void>;

}
