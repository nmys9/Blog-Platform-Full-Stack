import {inject, Injectable, signal} from '@angular/core';
import {PostApiService} from '@core/api/post-api.service';
import {PostResponse} from '@features/posts/models/post-response.model';
import {finalize, Observable, tap} from 'rxjs';
import {PostRequest} from '@features/posts/models/post-request.model';
import {CommentResponse} from '@features/comments/models/comment-response.model';

@Injectable({
  providedIn: 'root',
})
export class PostStateService {
  private readonly api = inject(PostApiService);

  private postsSignal = signal<PostResponse[]>([]);
  private selectedPostSignal = signal<PostResponse | null>(null);
  private loadingSignal = signal(false);
  private errorSignal = signal<string | null>(null);

  readonly posts = this.postsSignal.asReadonly();
  readonly selectedPost = this.selectedPostSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  loadPosts(categoryId?: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.api.getPosts(categoryId).pipe(
      finalize(() => this.loadingSignal.set(false)),
    ).subscribe({
      next: (res) => this.postsSignal.set(res),
      error: (err) => this.errorSignal.set(err.message),
    })
  }

  loadPost(id: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.api.getPostById(id).pipe(
      finalize(() => this.loadingSignal.set(false)),
    ).subscribe({
      next: (res) => this.selectedPostSignal.set(res),
      error: (err) => this.errorSignal.set(err.message),
    })
  }

  loadPostsByUserId(userId: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.api.getPostsByUserId(userId).pipe(
      finalize(() => this.loadingSignal.set(false)),
    ).subscribe({
      next: (res) => this.postsSignal.set(res),
      error: (err) => this.errorSignal.set(err.message),
    })
  }

  getPostById(id: number): Observable<PostResponse> {
    return this.api.getPostById(id).pipe(
      tap(post => this.selectedPostSignal.set(post)),
    )
  }

  createPost(request: PostRequest): Observable<PostResponse> {
    return this.api.createPost(request).pipe(
      tap(post => {
        this.postsSignal.update(current => [post, ...current]);
      })
    );
  }

  updatePost(id: number, request: PostRequest): Observable<PostResponse> {
    return this.api.updatePost(id, request).pipe(
      tap(post => {
        this.postsSignal.update(current =>
        current.map((c) => c.id === post.id ? post: c));
      })
    );
  }

  deletePost(id: number): Observable<void> {
    return this.api.deletePost(id).pipe(
      tap(() => {
        this.postsSignal.update(current =>
          current.filter((c) => c.id !== id),
        );
      })
    );
  }

  updateSelectedPostComments(newComment: CommentResponse): void {
    const currentPost = this.selectedPostSignal();
    if (currentPost) {
      this.selectedPostSignal.set({
        ...currentPost,
        comments: [newComment, ...currentPost.comments],
      })
    }
  }

  deleteCommentFromSelectedPost(commentId: number): void {
    const currentPost = this.selectedPostSignal();
    if (currentPost) {
      this.selectedPostSignal.set({
        ...currentPost,
        comments: currentPost.comments.filter(c => c.id !== commentId),
      });
    }
  }


}
