import {Component, inject, input, signal, ViewChild} from '@angular/core';
import {PostFormComponent} from '@features/posts/components/post-form/post-form.component';
import {HasUnsavedChanges} from '@core/guards/unsaved-changes.guard';
import {PostStateService} from '@state/post-state.service';
import {Router} from '@angular/router';
import {PostRequest} from '@features/posts/models/post-request.model';
import {finalize} from 'rxjs';

@Component({
  selector: 'app-post-add',
  imports: [PostFormComponent],
  templateUrl: './post-add.html',
  styleUrl: './post-add.scss',
})
export class PostAdd implements HasUnsavedChanges{
  @ViewChild(PostFormComponent) postForm! : PostFormComponent;

  private postState = inject(PostStateService);
  private router = inject(Router);

  saving = signal(false);

  hasUnsavedChanges(): boolean {
    return this.postForm?.isDirty?? false;
  }

  onFormSubmitted(data: PostRequest): void {
   this.saving.set(true);

   this.postState.createPost(data).pipe(
     finalize(() => this.saving.set(false)),
   ).subscribe({
     next: (post) => {
       this.postForm.markAsPristine();
       this.router.navigate(['/posts/explore', post.id]);
     },
   });
  }
}
