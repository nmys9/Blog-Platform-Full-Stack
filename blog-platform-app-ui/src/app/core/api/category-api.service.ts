import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {CategoryResponse} from '@features/categories/models/category-response.model';
import {CategoryRequest} from '@features/categories/models/category-request.model';

@Injectable({
  providedIn: 'root',
})
export abstract class CategoryApiService {
  abstract getAll(): Observable<CategoryResponse[]> ;
  abstract getById(id: number): Observable<CategoryResponse>;
  abstract create(request: CategoryRequest): Observable<CategoryResponse>;
  abstract update(id: number, request: CategoryRequest): Observable<CategoryResponse>;
  abstract delete(id: number): Observable<void>;


}
