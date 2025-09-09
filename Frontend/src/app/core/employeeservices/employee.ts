import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { AuthService } from '../auth/auth';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private readonly apiBaseUrl = 'http://localhost:5000/api/v1';

  private readonly submitLeaveEndpoint = '/leaves/';
  private readonly getTasksEndpoint = '/tasks/fetchtask';
  private readonly updateTasksEndpoint = '/tasks/:taskId/status';


  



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
  getTasksforEmployee(): Observable<any[]> {
    const url = `${this.apiBaseUrl}${this.getTasksEndpoint}`;

    return this.http.get<any>(url, this.getHttpOptions()).pipe(
      tap(res => console.log('Unverified users response:', res)),
      map(res => Array.isArray(res.data) ? res.data : []),
      catchError(this.handleError)
    );
  }

  updateTaskStatus(taskId: string, status: 'assigned' | 'in progress' | 'completed'): Observable<any> {
  const url = `${this.apiBaseUrl}/tasks/${taskId}/status`;
  return this.http.put(url, { status }, this.getHttpOptions()).pipe(
    tap(() => console.log(`Task ${taskId} updated to ${status}`)),
    catchError(this.handleError)
  );
}



  submitLeave(data: { fromDate: string; toDate: string; reason: string }): Observable<any> {
  const url = `${this.apiBaseUrl}${this.submitLeaveEndpoint}`;
  return this.http.post(url, data, this.getHttpOptions()).pipe(
    tap(() => console.log('Leave submitted')),
    catchError(this.handleError)
  );
}

 /** Centralized error handler */
  private handleError(error: HttpErrorResponse): Observable<never> {
    const errorMsg =
      error.error?.message ||
      `Request failed with status ${error.status}: ${error.statusText}`;
    console.error('EmployeeService error:', error);
    return throwError(() => new Error(errorMsg));
  }
}


