import {inject, Injectable} from '@angular/core';
import {PostApiService} from '@core/api/post-api.service';
import { PostRequest } from "@features/posts/models/post-request.model";
import { PostResponse } from "@features/posts/models/post-response.model";
import { Observable } from "rxjs";
import {HttpClient} from '@angular/common/http';
import {environment} from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class HttpPostApiService extends PostApiService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiBaseUrl}/posts`;

    override getPosts(categoryId?: number): Observable<PostResponse[]> {
      let params = {};
      if(categoryId){
        params = {categoryId : categoryId.toString()};
      }
        return this.http.get<PostResponse[]>(this.baseUrl, {params});
    }

    override getPostById(id: number): Observable<PostResponse> {
        return this.http.get<PostResponse>(`${this.baseUrl}/${id}`);
    }

    override getPostsByUserId(userId: number): Observable<PostResponse[]> {
        return this.http.get<PostResponse[]>(`${this.baseUrl}/user/${userId}`);
    }

    override createPost(request: PostRequest): Observable<PostResponse> {
        return this.http.post<PostResponse>(this.baseUrl, request);
    }

    override updatePost(id: number, request: PostRequest): Observable<PostResponse> {
        return this.http.put<PostResponse>(`${this.baseUrl}/${id}`, request);
    }

    override deletePost(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }


}
