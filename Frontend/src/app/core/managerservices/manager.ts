import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { AuthService } from '../auth/auth';
import { Leave } from '../models/leave.model';
import { Employee,EmployeeApiResponse } from '../models/employee.model';
import { Task } from '../models/task.model';



@Injectable({
  providedIn: 'root'
})
export class ManagerService {
  private readonly apiBaseUrl = 'http://localhost:5000/api/v1';

  private readonly getLeavelistEndpoint = '/leaves/';
    private readonly getApprovedLeavelistEndpoint = '/leaves/approved';
     private readonly getRejectedLeavelistEndpoint = '/leaves/rejected';
  // private readonly updateLeaveEndpoint = '/leaves/:leaveId';
  private readonly createTaskEndpoint = '/tasks/createtask';
  private readonly getAssignedTasksEndpoint = '/tasks/assigned-tasks';
   private readonly getEmployeeEndpoint = '/tasks/employees/verified';
     private readonly getalltasksEndpoint = '/tasks/alltasks';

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

getLeave(): Observable<Leave[]> {
  const url = `${this.apiBaseUrl}${this.getLeavelistEndpoint}`;

  return this.http.get<any>(url, this.getHttpOptions()).pipe(
    tap(res => console.log('Leave list response:', res)),
    map(res => Array.isArray(res.data) ? res.data : []),
    catchError(this.handleError)
  );
}

getApprovedLeave(): Observable<Leave[]> {
  const url = `${this.apiBaseUrl}${this.getApprovedLeavelistEndpoint}`;

  return this.http.get<any>(url, this.getHttpOptions()).pipe(
    tap(res => console.log('Approved Leave list response:', res)),
    map(res => Array.isArray(res.data) ? res.data : []),
    catchError(this.handleError)
  );
}

getRejectedLeave(): Observable<Leave[]> {
  const url = `${this.apiBaseUrl}${this.getRejectedLeavelistEndpoint}`;

  return this.http.get<any>(url, this.getHttpOptions()).pipe(
    tap(res => console.log('Rejected Leave list response:', res)),
    map(res => Array.isArray(res.data) ? res.data : []),
    catchError(this.handleError)
  );
}


/** Approve a leave request */
approveLeave(leaveId: string): Observable<Leave> {
  const url = `${this.apiBaseUrl}/leaves/${leaveId}`;
  const body = { status: 'approved' };

  return this.http.put<any>(url, body, this.getHttpOptions()).pipe(
    tap(res => console.log('Approve leave response:', res)),
    map(res => res.data),
    catchError(this.handleError)
  );
}

/** Approve a leave request */
rejectLeave(leaveId: string): Observable<Leave> {
  const url = `${this.apiBaseUrl}/leaves/${leaveId}`;
  const body = { status: 'rejected' };

  return this.http.put<any>(url, body, this.getHttpOptions()).pipe(
    tap(res => console.log('Approve leave response:', res)),
    map(res => res.data),
    catchError(this.handleError)
  );
}


getVerifiedEmployees(): Observable<Employee[]> {
  const url = `${this.apiBaseUrl}${this.getEmployeeEndpoint}`;
  return this.http.get<EmployeeApiResponse>(url, this.getHttpOptions()).pipe(
    tap(res => console.log('Verified Employees:', res)),
    map(response => response.data),
    catchError(this.handleError)
  );
}

createTask(payload: any): Observable<any> {
  const url = `${this.apiBaseUrl}${this.createTaskEndpoint}`;
  return this.http.post(url, payload, this.getHttpOptions()).pipe(
    tap(res => console.log('Create Task Response:', res)),
    catchError(this.handleError)
  );
}


getAssignedTasks(): Observable<Task[]> {
  const url = `${this.apiBaseUrl}${this.getAssignedTasksEndpoint}`;
  return this.http.get<{ data: Task[] }>(url, this.getHttpOptions()).pipe(
    tap(res => console.log('Assigned Tasks:', res)),
    map(res => res.data),  // unwrap the tasks array from 'data'
    catchError(this.handleError)
  );
}

getAllTasks(): Observable<Task[]> {
  const url = `${this.apiBaseUrl}${this.getalltasksEndpoint}`;
  return this.http.get<{ data: Task[] }>(url, this.getHttpOptions()).pipe(
    tap(res => console.log('All Tasks:', res)),
    map(res => res.data),  // unwrap the tasks array from 'data'
    catchError(this.handleError)
  );
}



 /** Centralized error handler */
  private handleError(error: HttpErrorResponse): Observable<never> {
    const errorMsg =
      error.error?.message ||
      `Request failed with status ${error.status}: ${error.statusText}`;
    console.error('ManagerService error:', error);
    return throwError(() => new Error(errorMsg));
  }
}
