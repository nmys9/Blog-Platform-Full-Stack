import {AuthApiService} from '@core/api/auth-api.service';
import {HttpAuthApiService} from '@core/api/http/http-auth-api.service';
import {CategoryApiService} from '@core/api/category-api.service';
import {HttpCategoryApiService} from '@core/api/http/http-category-api.service';
import {PostApiService} from '@core/api/post-api.service';
import {HttpPostApiService} from '@core/api/http/http-post-api.service';
import {CommentApiService} from '@core/api/comment-api.service';
import {HttpCommentApiService} from '@core/api/http/http-comment-api.service';
import {UserApiService} from '@core/api/user-api.service';
import {HttpUserApiService} from '@core/api/http/http-user-api.service';

export const apiProviders = [
  { provide: AuthApiService, useClass: HttpAuthApiService},
  { provide: CategoryApiService, useClass: HttpCategoryApiService},
  { provide: PostApiService, useClass: HttpPostApiService},
  { provide: CommentApiService, useClass: HttpCommentApiService},
  { provide: UserApiService, useClass: HttpUserApiService},

]
