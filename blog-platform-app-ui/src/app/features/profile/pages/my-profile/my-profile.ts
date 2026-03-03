import {Component, effect, inject, signal} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {UserRequest} from '@features/profile/models/user-request.model';
import {AuthStateService} from '@state/auth-state.service';
import {HasUnsavedChanges} from '@core/guards/unsaved-changes.guard';
import {finalize} from 'rxjs';
import {ValidationMessageComponent} from '@shared/components/validation-message/validation-message.component';


@Component({
  selector: 'app-my-profile',
  imports: [
    ReactiveFormsModule,
    ValidationMessageComponent
  ],
  templateUrl: './my-profile.html',
  styleUrl: './my-profile.scss',
})
export class MyProfile implements HasUnsavedChanges{
  private fb = inject(FormBuilder);
  private  authState = inject(AuthStateService);

  readonly currentUser = this.authState.currentUser;
  saving = signal(false);
  errorMessage = signal<string | null>(null);


  updateUserForm = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: [{value: '', disabled: true}, [Validators.required, Validators.email]],
    bio: '',
  });

  constructor() {
    effect(() => {
      const user = this.currentUser();
      if (user) {
        this.updateUserForm.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          bio: user.bio,
        });
        this.updateUserForm.markAsPristine();
      } else {
        this.authState.loadMyProfile();
      }
    });
  }

  onSubmit() {
    if (this.updateUserForm.invalid) {
      this.updateUserForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set(null);

    const request: UserRequest = this.updateUserForm.getRawValue();
    this.authState.updateMyProfile(request).pipe(
      finalize(() => this.saving.set(false)),
    ).subscribe({
      next: () => this.updateUserForm.markAsPristine(),
      error: (err) => this.errorMessage.set(err.message)
    })

  }

  get isDirty(): boolean {
    return this.updateUserForm?.dirty ?? false;
  }

  hasUnsavedChanges(): boolean {
    return this.updateUserForm?.dirty?? false;
  }
}
