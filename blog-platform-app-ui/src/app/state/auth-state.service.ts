import {computed, inject, Injectable, signal} from '@angular/core';
import {AuthApiService} from '@core/api/auth-api.service';
import {TokenService} from '@core/auth/token.service';
import {User} from '@features/auth/models/user.model';
import {Role} from '@features/auth/models/role.model';
import {LoginRequest} from '@features/auth/models/login-request.model';
import {finalize, Observable, tap} from 'rxjs';
import {RegisterRequest} from '@features/auth/models/register-request.model';
import {UserApiService} from '@core/api/user-api.service';
import {UserRequest} from '@features/profile/models/user-request.model';

@Injectable({
  providedIn: 'root',
})
export class AuthStateService {
  private readonly authApi = inject(AuthApiService);
  private readonly userApi = inject(UserApiService);
  private readonly tokenService = inject(TokenService);

  private currentUserSignal = signal<User | null>(this.tokenService.getUser());
  private loadingSignal = signal(false);
  private errorSignal = signal<string | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isLoading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() != null);
  readonly isAdmin = computed(() => this.currentUser()?.role === Role.ADMIN);
  readonly displayName = computed(() => {
    const user = this.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  login(request: LoginRequest): Observable<User> {
    return this.authApi.login(request).pipe(
      tap((user) => this.currentUserSignal.set(user))
    );
  }

  register(request: RegisterRequest): Observable<User> {
    return this.authApi.register(request).pipe(
      tap((user) => this.currentUserSignal.set(user)),
    );
  }

  logout(): void  {
    this.authApi.logout();
    this.clearSession();
  }

  loadMyProfile(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.userApi.myProfile().pipe(
        finalize(() => this.loadingSignal.set(false))
      )
      .subscribe({
        next: (user) => this.currentUserSignal.set(user),
        error: (err) => this.errorSignal.set(err.message),
    });
  }

  updateMyProfile(request: UserRequest): Observable<User> {
    return this.userApi.updateProfile(request).pipe(
      tap((updatedUser) => {
        this.currentUserSignal.set(updatedUser);
        this.tokenService.setUser(updatedUser);
      }),
    );

  }

  clearSession(): void {
    this.tokenService.clear();
    this.currentUserSignal.set(null);
  }

}
