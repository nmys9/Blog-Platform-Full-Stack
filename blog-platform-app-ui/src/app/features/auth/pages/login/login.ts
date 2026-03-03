import {Component, inject, signal} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthStateService} from '@state/auth-state.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {LoginRequest} from '@features/auth/models/login-request.model';
import {finalize} from 'rxjs';
import {ValidationMessageComponent} from '@shared/components/validation-message/validation-message.component';

@Component({
  selector: 'app-login',
  imports: [
    ValidationMessageComponent,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  fb = inject(FormBuilder);
  authState = inject(AuthStateService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  errorMessage = signal<string | null>(null);
  loading = signal(false);

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    const request: LoginRequest = this.loginForm.getRawValue();
    this.authState.login(request).pipe(
      finalize(() => this.loading.set(false)),
    )
    .subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/posts/explore';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err) => {
        this.errorMessage.set(err.message);
      }
    });
  }

}
