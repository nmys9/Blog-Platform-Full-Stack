import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {PostResponse} from '@features/posts/models/post-response.model';
import {PostRequest} from '@features/posts/models/post-request.model';

@Injectable({
  providedIn: 'root',
})
export abstract class PostApiService {
  abstract getPosts(categoryId?: number): Observable<PostResponse[]>;
  abstract getPostById(id: number): Observable<PostResponse>;
  abstract getPostsByUserId(userId: number): Observable<PostResponse[]>;
  abstract createPost(request: PostRequest): Observable<PostResponse>;
  abstract updatePost(id: number, request: PostRequest): Observable<PostResponse>;
  abstract deletePost(id: number): Observable<void>;
}
