import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ManagerService } from '../../../core/managerservices/manager';
import { Task } from '../../../core/models/task.model';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-tasklistpage',
  imports: [MatCardModule, CommonModule],
  templateUrl: './tasklistpage.html',
  styleUrl: './tasklistpage.css'
})
export class Tasklistpage  implements OnInit {
  tasks: Task[] = [];
  loading = false;
  errorMessage = '';

  constructor(private managerService: ManagerService) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks(): void {
    this.loading = true;
    this.managerService.getAssignedTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = `Failed to load tasks: ${error.message}`;
        this.loading = false;
      },
    });
  }
}
