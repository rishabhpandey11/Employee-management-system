import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeeService } from '../../../core/employeeservices/employee';

@Component({
  selector: 'app-employeetask',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  templateUrl: './employeetask.html',
  styleUrl: './employeetask.css'
})
export class Employeetask implements OnInit {
  tasks: any[] = [];
  loading = false;

  constructor(
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks(): void {
    this.loading = true;
    this.employeeService.getTasksforEmployee().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: (err) => {
        this.snackBar.open('Failed to fetch tasks', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  updateStatus(taskId: string, status: string): void {
    this.employeeService.updateTaskStatus(taskId, status as any).subscribe({
      next: () => {
        this.snackBar.open('Task status updated', 'Close', { duration: 3000 });
        this.fetchTasks(); // Optional: refresh task list
      },
      error: (err) => {
        this.snackBar.open(`Error: ${err.message}`, 'Close', { duration: 3000 });
      }
    });
  }
}
