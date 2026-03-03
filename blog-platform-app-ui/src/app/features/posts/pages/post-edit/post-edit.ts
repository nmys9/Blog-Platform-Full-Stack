import {Component, computed, effect, inject, input, signal, ViewChild} from '@angular/core';
import {PostStateService} from '@state/post-state.service';
import {PostFormComponent} from '@features/posts/components/post-form/post-form.component';
import {Router} from '@angular/router';
import {HasUnsavedChanges} from '@core/guards/unsaved-changes.guard';
import {PostRequest} from '@features/posts/models/post-request.model';
import {finalize} from 'rxjs';

@Component({
  selector: 'app-post-edit',
  imports: [
    PostFormComponent
  ],
  templateUrl: './post-edit.html',
  styleUrl: './post-edit.scss',
})
export class PostEdit  implements HasUnsavedChanges{
  @ViewChild(PostFormComponent) postForm! : PostFormComponent;

  private postState = inject(PostStateService);
  private router = inject(Router);

  saving = signal(false);
  errorMessage = signal<string | null>(null);

  postId = input<number>();

  selectedPost = this.postState.selectedPost;

  request = computed<PostRequest | null>(() => {
    const post = this.selectedPost();
    if (!post) return null;

    return {
      title: post.title,
      content: post.content,
      categoryId: post.category.id
    };
  });

  constructor() {
    effect(() => {
      const id = this.postId();
      if (id === undefined) return;
      this.postState.loadPost(id);
    });
  }

  hasUnsavedChanges(): boolean {
    return this.postForm?.isDirty?? false;
  }

  onFormSubmitted(data: PostRequest): void {
    const id = this.postId();
    if(!id) return;

    this.saving.set(true);

    this.postState.updatePost(id, data).pipe(
      finalize(() => this.saving.set(false)),
    ).subscribe({
      next: (updatePost) => {
        this.postForm.markAsPristine();
        this.router.navigate(['/posts/explore', updatePost.id]);
      },
      error: (err) => {
        this.errorMessage.set(err.message);
      }
    });

  }

}
