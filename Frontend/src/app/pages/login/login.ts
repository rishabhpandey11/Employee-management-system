// Import Angular core features and decorators
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/auth/auth';
import { HttpErrorResponse } from '@angular/common/http';
// Import Angular form-related classes for reactive forms
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatIconModule} from '@angular/material/icon';

// Import Material Snackbar to show toast notifications
import { MatSnackBar } from '@angular/material/snack-bar';

// Import Angular Material UI modules
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
   standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  loginForm!: FormGroup;   // Reactive form instance to group input controls (e.g., username, password)
  errorMessage: string = ''; // Holds error messages to show when login fails or fields are invalid




  constructor(
    private authService: AuthService,       // injected to manage login, logout, and token operations
    private router: Router,                 // injected to navigate between routes (e.g., redirect to login or dashboard)
    private snackBar: MatSnackBar           // injected to display user friendly confirmation messages (e.g., success or error notifications) during logged in or logged out
  ) { }


  ngOnInit(): void {
    // This lifecycle hook is called once the component has been initialized

    this.loginForm = new FormGroup({  // Creating a reactive form group with two controls: username and password

      email: new FormControl('', [Validators.required]),
      // Initializes the 'username' field with an empty string
      // Adds a 'required' validator to ensure it is not empty

      password: new FormControl('', [Validators.required])
      // Initializes the 'password' field with an empty string
      // Adds a 'required' validator to ensure it is not empty
    });
  }


  /*  a function to control the validation of form */
  get f() {
    return this.loginForm.controls;
  }



onLogin(): void {
  if (this.loginForm.invalid) {
    this.errorMessage = 'Please enter all details.';
    return;
  }

  this.errorMessage = '';
  const { email, password } = this.loginForm.value;
  console.log('Form submitted:', this.loginForm.value);

  this.authService.login(email, password).subscribe({
    next: () => {
      console.log('Login successful');

      this.snackBar.open('Login successful!', 'Close', {
        duration: 2000,
        panelClass: ['snackbar-success'],
        horizontalPosition: 'left',
        verticalPosition: 'bottom',
      });

      // Get role from cookie and route accordingly
      const role = this.authService.getUserRole();

      switch (role) {
        case 'admin':
          this.router.navigate(['admin/dashboard']);
          break;
        case 'manager':
          this.router.navigate(['manager/dashboard']);
          break;
        case 'user':
          this.router.navigate(['employee/dashboard']);
          break;
        default:
          this.router.navigate(['employee/dashboard']); // fallback
      }
    },
    error: (err: HttpErrorResponse) => {
      console.error('Login failed:', err.message);

      this.snackBar.open('Login failed: ' + err.error?.message || err.message, 'Close', {
        duration: 3000,
        panelClass: ['snackbar-error'],
        horizontalPosition: 'center',
        verticalPosition: 'top',
      });
    }
  });
}



  clearErrorMessage(): void {
    this.errorMessage = ''; // Reset error message when the user types something in the form field
  }
}
