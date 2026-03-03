import {Component, inject, OnInit} from '@angular/core';
import {AuthStateService} from '@state/auth-state.service';
import {PostStateService} from '@state/post-state.service';
import {PostListComponent} from '@features/posts/components/post-list/post-list.component';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-my-posts',
  imports: [
    PostListComponent,
    RouterLink,
  ],
  templateUrl: './my-posts.html',
  styleUrl: './my-posts.scss',
})
export class MyPosts implements OnInit {
  authState = inject(AuthStateService);
  postState = inject(PostStateService);

  currentUser = this.authState.currentUser;
  isLoggedIn = this.authState.isLoggedIn;
  posts = this.postState.posts;

  ngOnInit(): void {
    const userId = this.currentUser()?.id;
    if(!userId) return;

    this.postState.loadPostsByUserId(userId);
  }

}
