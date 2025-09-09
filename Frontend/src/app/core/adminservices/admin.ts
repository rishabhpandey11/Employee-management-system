import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { AuthService } from '../auth/auth';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly apiBaseUrl = 'http://localhost:5000/api/v1';

  private readonly getUnverifiedUsersEndpoint = '/users/unverified-users';
  private readonly verifyUserEndpoint = '/users/verify-user'; // /:userId
  private readonly healthCheckEndpoint = '/healthcheck'; // clean path
  private readonly getVerifiedUsersEndpoint = '/users/verified-users';
  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  /** Get headers with optional bearer token */
  private getHttpOptions(): { headers: HttpHeaders } {
    let headers = new HttpHeaders({
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    });

    const token = this.authService.getToken();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return { headers };
  }

  /** GET list of unverified users */
  getUnverifiedUsers(): Observable<any[]> {
    const url = `${this.apiBaseUrl}${this.getUnverifiedUsersEndpoint}`;

    return this.http.get<any>(url, this.getHttpOptions()).pipe(
      tap(res => console.log('Unverified users response:', res)),
      map(res => Array.isArray(res.data) ? res.data : []),
      catchError(this.handleError)
    );
  }

  /** PUT: Verify a user and assign role */
verifyUser(userId: string, role: string): Observable<any> {
  const url = `${this.apiBaseUrl}${this.verifyUserEndpoint}/${userId}`;
  const body = {
    role: role,
    isVerified: true
  };

  return this.http.put<any>(url, body, this.getHttpOptions()).pipe(
    tap(res => console.log(`User ${userId} verified with role ${role}`, res)),
    catchError(this.handleError)
  );
}

  /** GET system health data */
  getSystemHealth(): Observable<any> {
    const url = `${this.apiBaseUrl}${this.healthCheckEndpoint}`;
    return this.http.get<any>(url, this.getHttpOptions()).pipe(
      tap(res => console.log('Health check response:', res)),
      map(res => res.data),
      catchError(this.handleError)
    );
  }

  /** GET list of verified users */
  getVerifiedUsers(): Observable<any[]> {
    const url = `${this.apiBaseUrl}${this.getVerifiedUsersEndpoint}`;

    return this.http.get<any>(url, this.getHttpOptions()).pipe(
      tap(res => console.log('Verified users response:', res)),
      map(res => Array.isArray(res.data) ? res.data : []),
      catchError(this.handleError)
    );
  }

  /** Centralized error handler */
  private handleError(error: HttpErrorResponse): Observable<never> {
    const errorMsg =
      error.error?.message ||
      `Request failed with status ${error.status}: ${error.statusText}`;
    console.error('AdminService error:', error);
    return throwError(() => new Error(errorMsg));
  }
}
