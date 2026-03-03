import {inject, Injectable, signal} from '@angular/core';
import {CategoryApiService} from '@core/api/category-api.service';
import {finalize, Observable, tap} from 'rxjs';
import {CategoryResponse} from '@features/categories/models/category-response.model';
import {CategoryRequest} from '@features/categories/models/category-request.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryStateService {
  private readonly api = inject(CategoryApiService);

  private categoriesSignal = signal<CategoryResponse[]>([]);
  private selectedCategorySignal = signal<CategoryResponse | null>(null);
  private loadingSignal = signal(false);
  private errorSignal = signal<string | null>(null);

  readonly categories = this.categoriesSignal.asReadonly();
  readonly selectedCategory = this.selectedCategorySignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  loadCategories(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.api.getAll().pipe(
      finalize(() => this.loadingSignal.set(false)),
    ).subscribe({
      next: (res) => this.categoriesSignal.set(res),
      error: (err) => this.errorSignal.set(err.message),
    });
  }

  loadCategoryById(id: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.api.getById(id).pipe(
      finalize(() => this.loadingSignal.set(false)),
    ).subscribe({
      next: (res) => this.selectedCategorySignal.set(res),
      error: (err) => this.errorSignal.set(err.message),
    })
  }

  createCategory(request: CategoryRequest): Observable<CategoryResponse> {
    return this.api.create(request).pipe(
      tap(category => {
        this.categoriesSignal.update(current => [category, ...current]);
      })
    )
  }

  updateCategory(id: number, request: CategoryRequest): Observable<CategoryResponse> {
    return this.api.update(id, request).pipe(
      tap(category => {
        this.categoriesSignal.update(current =>
          current.map((c) => c.id === category.id ? category : c));
      })
    )
  }

  deleteCategory(id: number): Observable<void> {
    return this.api.delete(id).pipe(
      tap(() => {
        this.categoriesSignal.update(current =>
          current.filter((c) => c.id !== id));
      })
    )
  }

  clearSelectedCategory() {
    this.selectedCategorySignal.set(null);
  }


}
