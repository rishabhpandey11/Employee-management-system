import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ManagerService } from '../../../core/managerservices/manager';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { EmployeeService } from '../../../core/employeeservices/employee';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-employeeleave',
  imports: [
    CommonModule,
    ReactiveFormsModule,         // ✅ Add this
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
      MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './employeeleave.html',
  styleUrl: './employeeleave.css'
})
export class Employeeleave implements OnInit {
  leaveForm!: FormGroup;

  constructor(
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.leaveForm = new FormGroup({
      fromDate: new FormControl('', Validators.required),
      toDate: new FormControl('', Validators.required),
      reason: new FormControl('', Validators.required)
    });
  }

  get f() {
    return this.leaveForm.controls;
  }

  submit(): void {
    if (this.leaveForm.invalid) {
      this.snackBar.open('Please fill all required fields.', 'Close', { duration: 3000 });
      return;
    }

    const leaveData = this.leaveForm.value;

    this.employeeService.submitLeave(leaveData).subscribe({
      next: () => {
        this.snackBar.open('Leave submitted successfully.', 'Close', { duration: 3000 });
        this.router.navigate(['/dashboard']); // or wherever appropriate
      },
      error: (err) => {
        this.snackBar.open('Failed to submit leave: ' + err.message, 'Close', { duration: 3000 });
      }
    });
  }
}
