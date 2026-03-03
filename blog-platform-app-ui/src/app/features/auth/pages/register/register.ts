import {Component, inject, signal} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthStateService} from '@state/auth-state.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {finalize} from 'rxjs';
import {ValidationMessageComponent} from '@shared/components/validation-message/validation-message.component';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    ValidationMessageComponent
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  fb = inject(FormBuilder);
  authState = inject(AuthStateService);
  router = inject(Router);

  registerForm = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  errorMessage = signal<string | null>(null);
  loading = signal(false);

  onSubmit(): void {
    if ( this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    const request = this.registerForm.getRawValue();
    this.authState.register(request).pipe(
      finalize(() => this.loading.set(false)),
    ).subscribe({
      next: () => this.router.navigateByUrl('/posts'),
      error: (err) => this.errorMessage.set(err.message),
    });
  }

}
