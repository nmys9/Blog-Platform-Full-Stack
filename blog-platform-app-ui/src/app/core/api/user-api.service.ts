import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {UserRequest} from '@features/profile/models/user-request.model';
import {User} from '@features/auth/models/user.model';

@Injectable({
  providedIn: 'root',
})
export abstract class UserApiService {
  abstract myProfile(): Observable<User>;
  abstract updateProfile(request: UserRequest): Observable<User>;
}
