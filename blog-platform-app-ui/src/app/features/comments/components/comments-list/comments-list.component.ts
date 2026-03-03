import {Component, input} from '@angular/core';
import {CommentResponse} from '@features/comments/models/comment-response.model';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-comments-list',
  imports: [
    DatePipe
  ],
  templateUrl: './comments-list.component.html',
  styleUrl: './comments-list.component.scss',
})
export class CommentsListComponent {

  comments = input<CommentResponse[]>();
}
