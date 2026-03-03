import { Injectable } from '@angular/core';
import {CommentRequest} from '@features/comments/models/comment-request.model';
import {Observable} from 'rxjs';
import {CommentResponse} from '@features/comments/models/comment-response.model';

@Injectable({
  providedIn: 'root',
})
export abstract class CommentApiService {
  abstract createComment(postId: number, request: CommentRequest): Observable<CommentResponse>;
  abstract deleteComment(postId: number, commentId: number): Observable<void>;
}
