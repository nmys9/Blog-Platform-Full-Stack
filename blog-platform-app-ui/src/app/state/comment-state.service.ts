import {computed, inject, Injectable, signal} from '@angular/core';
import {CommentApiService} from '@core/api/comment-api.service';
import {CommentRequest} from '@features/comments/models/comment-request.model';
import {Observable, tap} from 'rxjs';
import {CommentResponse} from '@features/comments/models/comment-response.model';
import {PostStateService} from '@state/post-state.service';

@Injectable({
  providedIn: 'root',
})
export class CommentStateService {
  private readonly api = inject(CommentApiService);
  private readonly postState = inject(PostStateService);

  private comments = computed(
    () => this.postState.selectedPost()?.comments ?? []);

  createComment(postId: number, request: CommentRequest): Observable<CommentResponse> {
    return this.api.createComment(postId, request).pipe(
      tap(newComment => {
        this.postState.updateSelectedPostComments(newComment);
      })
    );
  }

  deleteComment(postId: number, commentId: number): Observable<void> {
    return this.api.deleteComment(postId, commentId).pipe(
      tap(() => {
        this.postState.deleteCommentFromSelectedPost(commentId);
      })
    );
  }

}
