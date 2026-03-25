import { ApplicationConfig } from '@angular/core';
import { provideRouter, withHashLocation, withRouterConfig } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './services/auth.interceptor';

/**
 * Root application configuration.
 *
 * - withHashLocation()  — uses hash-based URLs (e.g. /#/student) so the
 *   Angular SPA works correctly when served from a static file server without
 *   server-side URL rewriting.
 * - onSameUrlNavigation: 'reload' — forces components to re-initialise when
 *   the user navigates to the route they are already on (useful for refresh).
 * - withFetch()         — uses the native Fetch API instead of XHR for HTTP calls.
 * - authInterceptor     — placeholder interceptor for attaching auth headers in future.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withHashLocation(), withRouterConfig({ onSameUrlNavigation: 'reload' })),
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor])
    )
  ]
};
