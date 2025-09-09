import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ManagerService } from '../../../core/managerservices/manager';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Employee } from '../../../core/models/employee.model';

@Component({
  selector: 'app-taskform',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule 
  ],
  templateUrl: './taskform.html',
  styleUrls: ['./taskform.css']
})
export class TaskformComponent implements OnInit {
  taskForm!: FormGroup;
  employees: Employee[] = [];
  errorMessage: string = '';

  constructor(
    private managerService: ManagerService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.taskForm = new FormGroup({
      title: new FormControl('', [Validators.required]),
      description: new FormControl(''),  // Optional field (no validator)
      assignedTo: new FormControl('', [Validators.required]),
      department: new FormControl('', [Validators.required]),
      dueDate: new FormControl('', [Validators.required])
    });

    this.managerService.getVerifiedEmployees().subscribe({
      next: (data) => {
        this.employees = data;
      },
      error: () => {
        this.snackBar.open('Failed to load employees', 'Close', { duration: 3000 });
      }
    });
  }

  get f() {
    return this.taskForm.controls;
  }

  submit(): void {
    if (this.taskForm.invalid) {
      this.snackBar.open('Please fill all required fields', 'Close', { duration: 3000 });
      return;
    }

    const payload = {
      title: this.taskForm.value.title,
      description: this.taskForm.value.description,
      assignedTo: this.taskForm.value.assignedTo,
      department: this.taskForm.value.department,
      dueDate: this.taskForm.value.dueDate,
      status: 'assigned'
    };

    this.managerService.createTask(payload).subscribe({
      next: () => {
        this.snackBar.open('Task assigned successfully', 'Close', { duration: 3000 });
        this.taskForm.reset();
        this.taskForm.markAsPristine();
        this.taskForm.markAsUntouched();
      },
      error: (err: HttpErrorResponse) => {
        this.snackBar.open('Error assigning task: ' + err.message, 'Close', { duration: 3000 });
      }
    });
  }
}
