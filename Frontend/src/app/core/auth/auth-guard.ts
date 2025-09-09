import { Injectable } from '@angular/core';
import { CanActivate, CanActivateChild, ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root' // Makes this guard available application-wide without needing to declare it in providers[]
})
export class AuthGuard implements CanActivate, CanActivateChild {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.checkAccess(route);
  }

  canActivateChild(route: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.checkAccess(route);
  }

  private checkAccess(route: ActivatedRouteSnapshot): boolean | UrlTree {
    if (!this.authService.isLoggedIn()) {
      // Not logged in: redirect to login page
      return this.router.parseUrl('/login');
    }

    const expectedRole = route.data['expectedRole']; // string or string[]
    if (expectedRole && !this.authService.hasRole(expectedRole)) {
      // Role mismatch: redirect to user's dashboard based on actual role
      const actualRoles = this.authService.getUserRoles();
      const primaryRole = actualRoles.length ? actualRoles[0] : 'user'; 
      return this.router.parseUrl(`/${primaryRole}/dashboard`);
    }

    return true;
  }
}