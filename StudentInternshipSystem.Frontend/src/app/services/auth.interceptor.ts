import { HttpInterceptorFn } from '@angular/common/http';

/**
 * HTTP interceptor placeholder for authentication.
 * Currently passes requests through unchanged.
 * In a future authenticated version, this is where a JWT Bearer token
 * would be attached to outgoing request headers.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
