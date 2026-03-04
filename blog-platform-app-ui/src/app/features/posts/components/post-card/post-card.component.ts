import {Component, computed, inject, input} from '@angular/core';
import {PostResponse} from '@features/posts/models/post-response.model';
import {DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {AuthStateService} from '@state/auth-state.service';
import {TruncatePipe} from '@shared/pipes/truncate.pipe';
import {PostStateService} from '@state/post-state.service';

@Component({
  selector: 'app-post-card',
  imports: [
    DatePipe,
    RouterLink,
    TruncatePipe
  ],
  templateUrl: './post-card.component.html',
  styleUrl: './post-card.component.scss',
})
export class PostCardComponent {
  postState = inject(PostStateService);
  post = input.required<PostResponse>();

  currentUser = inject(AuthStateService).currentUser;

  owner = computed(() => {
    const user = this.currentUser();
    if(!user) return false;
    if(this.post().user.id == user.id) return true;
    else return false;
  });

  showActions = input(false);

  deletePost(id: number) {
    this.postState.deletePost(id).subscribe();
  }
}
