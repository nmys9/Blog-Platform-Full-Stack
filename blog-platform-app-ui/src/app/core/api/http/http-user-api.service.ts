import {inject, Injectable} from '@angular/core';
import {UserApiService} from '@core/api/user-api.service';
import { UserRequest } from "@features/profile/models/user-request.model";
import { Observable } from "rxjs";
import {HttpClient} from '@angular/common/http';
import {TokenService} from '@core/auth/token.service';
import {environment} from '@env/environment';
import {User} from '@features/auth/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class HttpUserApiService extends UserApiService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiBaseUrl}/users`;

    override myProfile(): Observable<User> {
        return this.http.get<User>(`${this.baseUrl}/profile`);
    }

    override updateProfile(request: UserRequest): Observable<User> {
        return this.http.put<User>(`${this.baseUrl}/profile`, request);
    }

}
