import {CategoryResponse} from '@features/categories/models/category-response.model';
import {SummaryUserResponse} from '@features/auth/models/summary-user-response.model';
import {CommentResponse} from '@features/comments/models/comment-response.model';

export interface PostResponse {
  id: number;
  title: string;
  content: string;
  user: SummaryUserResponse,
  category: CategoryResponse,
  comments: CommentResponse[],
  createdAt: string;
  updatedAt: string;
}
