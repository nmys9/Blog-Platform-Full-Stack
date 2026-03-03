import {Component, computed, inject, OnInit, signal} from '@angular/core';
import {CategoryStateService} from '@state/category-state.service';
import {PostStateService} from '@state/post-state.service';
import {CategoriesListComponent} from '@features/categories/components/cateories-list/categories-list.component';
import {PostListComponent} from '@features/posts/components/post-list/post-list.component';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {AuthStateService} from '@state/auth-state.service';
import {CategoryAddComponent} from '@features/categories/components/category-add/category-add.component';

@Component({
  selector: 'app-posts-explore',
  imports: [
    CategoriesListComponent,
    PostListComponent,
    CategoryAddComponent,
    RouterLink
  ],
  templateUrl: './posts-explore.html',
  styleUrl: './posts-explore.scss',
})
export class PostsExplore implements OnInit {
  categoryState = inject(CategoryStateService);
  postState = inject(PostStateService);
  route = inject(ActivatedRoute);

  isAdmin = inject(AuthStateService).isAdmin;
  isLoggedIn = inject(AuthStateService).isLoggedIn;

  posts = this.postState.posts;
  isPostLoading = this.postState.loading;
  postError = this.postState.error;

  categories = this.categoryState.categories;
  isCategoryLoading = this.categoryState.loading;
  categoryError = this.categoryState.error;

  postTitle = computed(() => {
    const selected = this.categoryState.selectedCategory();
    return selected ? `${selected.name} Posts` : 'All Community Posts';
  });

  showAddDialog = signal(false);

  ngOnInit(): void {
    this.categoryState.loadCategories();

    this.route.queryParams.subscribe(params => {
      const id =params['categoryId'];
      if (id) {
        this.categoryState.loadCategoryById(Number(id));
        this.postState.loadPosts(Number(id));
      } else {
        this.categoryState.clearSelectedCategory();
        this.postState.loadPosts();
      }
    })

  }

  onAddClick() {
    this.showAddDialog.set(true);
  }

  onAddCancel() {
    this.showAddDialog.set(false);
  }

}
