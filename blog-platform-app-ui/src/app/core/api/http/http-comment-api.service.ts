import {inject, Injectable} from '@angular/core';
import {CommentApiService} from '@core/api/comment-api.service';
import { CommentRequest } from "@features/comments/models/comment-request.model";
import { CommentResponse } from "@features/comments/models/comment-response.model";
import { Observable } from "rxjs";
import {HttpClient} from '@angular/common/http';
import {environment} from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class HttpCommentApiService extends CommentApiService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = environment.apiBaseUrl;

    override createComment(postId: number, request: CommentRequest): Observable<CommentResponse> {
        return this.http.post<CommentResponse>(`${this.baseUrl}/posts/${postId}/comments`, request);
    }

    override deleteComment(postId: number, commentId: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/posts/${postId}/comments/${commentId}`);
    }

}
