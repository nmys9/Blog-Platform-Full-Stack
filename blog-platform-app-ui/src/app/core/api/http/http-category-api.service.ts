import {inject, Injectable} from '@angular/core';
import {CategoryApiService} from '@core/api/category-api.service';
import { CategoryRequest } from "@features/categories/models/category-request.model";
import { CategoryResponse } from "@features/categories/models/category-response.model";
import { Observable } from "rxjs";
import {HttpClient} from '@angular/common/http';
import {environment} from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class HttpCategoryApiService extends CategoryApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/categories`;

  override getAll(): Observable<CategoryResponse[]> {
      return this.http.get<CategoryResponse[]>(this.baseUrl);
  }

  override getById(id: number): Observable<CategoryResponse> {
    return this.http.get<CategoryResponse>(`${this.baseUrl}/${id}`);
  }

  override create(request: CategoryRequest): Observable<CategoryResponse> {
      return this.http.post<CategoryResponse>(this.baseUrl, request);
  }

  override update(id: number, request: CategoryRequest): Observable<CategoryResponse> {
      return this.http.put<CategoryResponse>(`${this.baseUrl}/${id}`, request);
  }

  override delete(id: number): Observable<void> {
      return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

}
