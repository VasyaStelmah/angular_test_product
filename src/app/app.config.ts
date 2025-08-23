import {
  ApplicationConfig,
  isDevMode,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideRouterStore } from '@ngrx/router-store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideStore } from '@ngrx/store';
import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { backendApiInterceptor } from './core/interceptors/backend-api-response.interceptor';
import { ROOT_EFFECTS, ROOT_REDUCERS } from './core/store/root.state';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withInterceptors([backendApiInterceptor])),
    provideStore(ROOT_REDUCERS),
    provideRouterStore(),
    provideEffects(ROOT_EFFECTS),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
  ],
};
