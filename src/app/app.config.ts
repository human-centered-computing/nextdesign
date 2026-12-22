import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withNavigationErrorHandler } from '@angular/router';
import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { authTokenInterceptor } from '@platform/core/auth/token.interceptor';
import { apiErrorInterceptor } from '@platform/core/http/api-error.interceptor';
import { loadingInterceptor } from '@platform/core/http/loading.interceptor';
import { routes } from './app.routes';
import { localChunkRecovery } from './local-navigation-recovery';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection(), provideAnimations(),
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withNavigationErrorHandler(event => {
        const next = localChunkRecovery(event.error, event.url, window.location.origin, {
          getItem: key => window.sessionStorage.getItem(key),
          setItem: (key, value) => window.sessionStorage.setItem(key, value),
        });
        if (next) window.location.assign(next);
      })),
    provideHttpClient(withXhr(), withInterceptors([loadingInterceptor, authTokenInterceptor, apiErrorInterceptor]))]
};

