import {Component, effect, inject, input, ViewChild} from '@angular/core';
import {PostStateService} from '@state/post-state.service';
import {DatePipe} from '@angular/common';
import {CommentsListComponent} from '@features/comments/components/comments-list/comments-list.component';
import {CommentAddComponent} from '@features/comments/components/comment-add/comment-add.component';
import {AuthStateService} from '@state/auth-state.service';
import {HasUnsavedChanges} from '@core/guards/unsaved-changes.guard';

@Component({
  selector: 'app-post-details',
  imports: [
    DatePipe,
    CommentsListComponent,
    CommentAddComponent
  ],
  templateUrl: './post-details.html',
  styleUrl: './post-details.scss',
})
export class PostDetails implements HasUnsavedChanges{
  @ViewChild(CommentAddComponent) commentForm!: CommentAddComponent;


  postState = inject(PostStateService);
  authState = inject(AuthStateService);

  selectedPost = this.postState.selectedPost;
  isLoggedIn = this.authState.isLoggedIn;
  postId = input<number>();


  constructor() {
    effect(() => {
      const id = this.postId();
      if( id === undefined ) return;

      this.postState.loadPost(id);

    });
  }

  hasUnsavedChanges(): boolean {
    return this.commentForm?.isDirty?? false;
  }
}
