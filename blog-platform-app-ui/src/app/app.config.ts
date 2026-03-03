import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {provideRouter, withComponentInputBinding} from '@angular/router';

import { routes } from './app.routes';
import {apiProviders} from '@core/api/providers';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {errorInterceptor} from '@core/interceptor/error.interceptor';
import {authInterceptor} from '@core/interceptor/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    ...apiProviders,
    provideHttpClient(withInterceptors([errorInterceptor, authInterceptor])),
  ]
};
