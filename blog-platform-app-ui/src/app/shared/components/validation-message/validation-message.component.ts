import {Component, computed, input} from '@angular/core';
import {AbstractControl} from '@angular/forms';

@Component({
  selector: 'app-validation-message',
  imports: [],
  templateUrl: './validation-message.component.html',
  styleUrl: './validation-message.component.scss',
})
export class ValidationMessageComponent {
  readonly control = input.required<AbstractControl>();
  readonly label = input<string>('Field');

  readonly errorMessage = computed(() => {
    const ctrl =this.control();

    if( !ctrl || !ctrl.errors || !ctrl.touched) return null;

    if ( ctrl.errors['required'] ) {
      return `${this.label()} is required.`;
    }

    if (ctrl.errors['email']) {
      return `Please enter a valid email address.`;
    }

    if (ctrl.errors['minlength']) {
      const min = ctrl.errors['minlength'].requiredLength;
      return `${this.label()} must be at least ${min} characters.`;
    }

    if (ctrl.errors['maxlength']) {
      const max = ctrl.errors['maxlength'].requiredLength;
      return `${this.label()} must be no more than ${max} characters.`;
    }

    return null;
  });
}
