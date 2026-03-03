import {Component, inject, output, signal} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {PostStateService} from '@state/post-state.service';
import {CategoryStateService} from '@state/category-state.service';
import {CommentRequest} from '@features/comments/models/comment-request.model';
import {finalize} from 'rxjs';
import {CategoryRequest} from '@features/categories/models/category-request.model';

@Component({
  selector: 'app-category-add',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './category-add.component.html',
  styleUrl: './category-add.component.scss',
})
export class CategoryAddComponent {
  fb = inject(FormBuilder);
  categoryState = inject(CategoryStateService);

  errorMessage = signal<string | null>(null);
  loading = signal(false);
  readonly cancelled = output<void>();

  categoryForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
  });

  get isDirty(): boolean {
    return this.categoryForm?.dirty ?? false;
  }

  onSubmit(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    const request: CategoryRequest = this.categoryForm.getRawValue();
    this.categoryState.createCategory(request).pipe(
      finalize(() => this.loading.set(false)),
    )
      .subscribe({
        next: () => {
          this.categoryForm.markAsPristine();
          this.categoryForm.reset();
          this.cancelled.emit();
        },
        error: (err) => {
          this.errorMessage.set(err.message);
        }
      })
  }

  onCancel() {
    this.cancelled.emit();
  }

}
