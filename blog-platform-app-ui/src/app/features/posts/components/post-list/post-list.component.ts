import {Component, computed, inject, input} from '@angular/core';
import {PostCardComponent} from '@features/posts/components/post-card/post-card.component';
import {PostResponse} from '@features/posts/models/post-response.model';
import {AuthStateService} from '@state/auth-state.service';

@Component({
  selector: 'app-post-list',
  imports: [
    PostCardComponent,
  ],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss',
})
export class PostListComponent {
  isLoggedIn = inject(AuthStateService).isLoggedIn;
  posts = input.required<PostResponse[]>();
  limit = input<number | null>(null);
  canEdit = input(false);

  displayedPosts = computed(() => {
    const sorted = [...this.posts()].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return dateB - dateA;
    });

    const limitValue = this.limit();
    return limitValue ? sorted.slice(0, limitValue) : sorted;
  });

}
