import {Component, inject, input, signal} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthStateService} from '@state/auth-state.service';
import {LoginRequest} from '@features/auth/models/login-request.model';
import {CommentRequest} from '@features/comments/models/comment-request.model';
import {CommentStateService} from '@state/comment-state.service';
import {finalize} from 'rxjs';
import {HasUnsavedChanges} from '@core/guards/unsaved-changes.guard';

@Component({
  selector: 'app-comment-add',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './comment-add.component.html',
  styleUrl: './comment-add.component.scss',
})
export class CommentAddComponent{

  fb = inject(FormBuilder);
  commentState = inject(CommentStateService);

  commentForm = this.fb.nonNullable.group({
    content: ['', Validators.required],
  });

  get isDirty(): boolean {
    return this.commentForm?.dirty ?? false;
  }

  postId = input.required<number>();
  errorMessage = signal<string | null>(null);
  loading = signal(false);

  onSubmit(): void {
    const id = this.postId();
    this.loading.set(true);
    this.errorMessage.set(null);

    const request: CommentRequest = this.commentForm.getRawValue();
    this.commentState.createComment(id, request).pipe(
      finalize(() => this.loading.set(false)),
    )
    .subscribe({
      next: () => {
        this.commentForm.markAsPristine();
        this.commentForm.reset();
      },
      error: (err) => {
        this.errorMessage.set(err.message);
      }
  })
  }


}
