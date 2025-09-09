import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/auth/auth';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-registeruser',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule, RouterModule
  ],
  templateUrl: './registeruser.html',
  styleUrl: './registeruser.css'
})
export class Registeruser implements OnInit {
  registerForm!: FormGroup;
  errorMessage: string = '';

  avatarFile: File | null = null;
  coverImageFile: File | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.registerForm = new FormGroup({
      fullName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required]),
      avatar: new FormControl(null, [Validators.required]),
      coverImage: new FormControl('')
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files && input.files.length > 0) {
      this.avatarFile = input.files[0];
      this.registerForm.patchValue({ avatar: this.avatarFile.name });
      this.registerForm.get('avatar')?.markAsTouched();
      this.registerForm.get('avatar')?.updateValueAndValidity();
    }
  }

  onCoverImageChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files && input.files.length > 0) {
      this.coverImageFile = input.files[0];
      this.registerForm.patchValue({ coverImage: this.coverImageFile.name });
    }
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      const controls = this.registerForm.controls;
      const invalidFields = Object.keys(controls).filter(
        key => key !== 'coverImage' && controls[key].invalid
      );

      if (invalidFields.length > 0) {
        this.errorMessage = 'Please enter all required details.';
        return;
      }
    }

    this.errorMessage = '';

    const { password, email, fullName } = this.registerForm.value;

    const formData = new FormData();
    formData.append('fullName', fullName);
    formData.append('email', email);
    formData.append('password', password);
    if (this.avatarFile) {
      formData.append('avatar', this.avatarFile);
    }
    if (this.coverImageFile) {
      formData.append('coverImage', this.coverImageFile);
    }

    this.authService.registerUser(formData).subscribe({
      next: () => {
        this.snackBar.open('User registered successfully!', 'Close', {
          duration: 3000,
          panelClass: ['snackbar-success'],
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
        });
        this.router.navigateByUrl('/login');
      },
      error: (err: HttpErrorResponse) => {
        this.snackBar.open('Registration failed: ' + err.message, 'Close', {
          duration: 3000,
          panelClass: ['snackbar-error'],
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      }
    });
  }

  clearErrorMessage(): void {
    this.errorMessage = '';
  }
}
