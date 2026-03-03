import {SummaryUserResponse} from '@features/auth/models/summary-user-response.model';

export interface CommentResponse {
  id: number;
  content: string;
  user: SummaryUserResponse;
  createdAt: string;
  updatedAt: string;
}
