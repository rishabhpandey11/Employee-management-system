import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';  // Added map here
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'auth_token';
  private readonly roleKey = 'user_role';
  private readonly apiBaseUrl = 'http://localhost:5000/api/v1';

  private readonly loginEndpoint = '/users/login';
  private readonly logoutEndpoint = '/users/logout';
  private readonly registerEndpoint = '/users/register';
  private readonly profileEndpoint = '/users/current-user';  // Used in getCurrentUserProfile

  private tokenTimer: any = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookieService: CookieService,
    private snackBar: MatSnackBar
  ) {}

  // ====================== TOKEN & ROLE HANDLING ======================

  getToken(): string | null {
    return this.cookieService.get(this.tokenKey) || null;
  }

  getUserRole(): string | null {
    return this.cookieService.get(this.roleKey) || null;
  }

  saveToken(token: string): void {
    this.cookieService.set(this.tokenKey, token, {
      expires: 1,
      path: '/',
      sameSite: 'Lax',
      secure: false // Change to true in production with HTTPS
    });
  }

  saveRole(role: string): void {
    this.cookieService.set(this.roleKey, role, {
      expires: 1,
      path: '/',
      sameSite: 'Lax',
      secure: false
    });
  }

  removeToken(): void {
    this.cookieService.delete(this.tokenKey, '/');
    this.cookieService.delete(this.roleKey, '/');
  }


   isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUserRoles(): string[] {
    const role = this.getUserRole();
    return role ? [role] : [];
  }

  hasRole(expectedRoles: string | string[]): boolean {
    if (!expectedRoles) return true; // agar expected role na diya ho to allow kare
    const rolesToCheck = Array.isArray(expectedRoles) ? expectedRoles : [expectedRoles];
    const userRoles = this.getUserRoles();
    return rolesToCheck.some(r => userRoles.includes(r));
  }

  // ====================== AUTO LOGOUT ======================

  startAutoLogoutTimer(): void {
    this.clearAutoLogoutTimer();
    this.tokenTimer = setTimeout(() => {
      console.warn('Auto logout triggered.');

      this.snackBar.open('Session expired. You have been logged out.', 'Close', {
        duration: 5000,
        horizontalPosition: 'center',
        verticalPosition: 'top',
        panelClass: ['snackbar-warning']
      });

      this.logout().subscribe(() => this.router.navigate(['/login']));
    }, 1.5 * 60 * 60 * 1000); // 1.5 hours
  }

  clearAutoLogoutTimer(): void {
    if (this.tokenTimer) {
      clearTimeout(this.tokenTimer);
      this.tokenTimer = null;
    }
  }

  // ====================== HEADERS ======================

  private getHttpOptions(): { headers: HttpHeaders  } {
    let headers = new HttpHeaders({
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    });

    const token = this.getToken();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }


    return { headers };
  }

  // ====================== AUTH API ======================

  registerUser(formData: FormData): Observable<any> {
    const url = `${this.apiBaseUrl}${this.registerEndpoint}`;
    return this.http.post<any>(url, formData).pipe(
      tap(response => console.log('User registered:', response)),
      catchError(error => {
        console.error('Registration error:', error);
        return throwError(() => error);
      })
    );
  }

  login(email: string, password: string): Observable<any> {
    const url = `${this.apiBaseUrl}${this.loginEndpoint}`;
    return this.http.post<any>(url, { email, password }).pipe(
      tap(response => {
        const accessToken = response?.data?.accessToken;
        const role = response?.data?.user?.role;

        if (accessToken && role) {
          this.saveToken(accessToken);
          this.saveRole(role);
          this.startAutoLogoutTimer();
          console.log('Login successful. Token and role saved to cookies.');
        } else {
          console.warn('Missing accessToken or role in response while logging user.');
        }
      }),
      catchError(error => {
        console.error('Login error:', error);
        return throwError(() => error);
      })
    );
  }

  logout(): Observable<any> {
    const url = `${this.apiBaseUrl}${this.logoutEndpoint}`;
    return this.http.post<any>(url, this.getHttpOptions()).pipe(
      tap(() => {
        this.removeToken();
        this.clearAutoLogoutTimer();
        console.log('User logged out.');
      }),
      catchError(error => {
        console.error('Logout error:', error);
        this.removeToken();
        this.clearAutoLogoutTimer();
        return of(null);
      })
    );
  }

  getCurrentUserProfile(): Observable<any> {
    const url = `${this.apiBaseUrl}${this.profileEndpoint}`;
    return this.http.get<any>(url, this.getHttpOptions()).pipe(
      tap(res => console.log('Profile API response:', res)),
      map(res => res.data),  // extract user object inside data
      catchError(this.handleError.bind(this))
    );
  }

  // Centralized error handler
  private handleError(error: HttpErrorResponse): Observable<never> {
    const errorMsg =
      error.error?.message ||
      `Request failed with status ${error.status}: ${error.statusText}`;
    console.error('AuthService error:', error);
    return throwError(() => new Error(errorMsg));
  }






}
