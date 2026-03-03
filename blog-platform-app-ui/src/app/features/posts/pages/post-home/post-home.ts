import {Component, inject, OnInit} from '@angular/core';
import {CategoryStateService} from '@state/category-state.service';
import {RouterLink} from '@angular/router';
import {PostStateService} from '@state/post-state.service';
import {PostListComponent} from '@features/posts/components/post-list/post-list.component';
import {CategoriesListComponent} from '@features/categories/components/cateories-list/categories-list.component';
import {AuthStateService} from '@state/auth-state.service';

@Component({
  selector: 'app-post-home',
  imports: [
    RouterLink,
    PostListComponent,
    CategoriesListComponent,
  ],
  templateUrl: './post-home.html',
  styleUrl: './post-home.scss',
})
export class PostHome implements OnInit {
  categoryState = inject(CategoryStateService);
  postState = inject(PostStateService);

  posts = this.postState.posts;
  isPostLoading = this.postState.loading;
  postError = this.postState.error;

  categories = this.categoryState.categories;
  isCategoryLoading = this.categoryState.loading;
  categoryError = this.categoryState.error;

  ngOnInit(): void {
    this.postState.loadPosts();
    this.categoryState.loadCategories();
  }

}
