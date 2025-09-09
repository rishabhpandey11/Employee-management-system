import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/auth/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profilecomponent.html',
  styleUrls: ['./profilecomponent.css'], // or .scss if you prefer
   imports: [
   CommonModule

  ],
})
export class ProfileComponent implements OnInit {
  userProfile: any = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  // ngOnInit(): void {
  //   this.loadUserProfile();
  // }

  ngOnInit(): void{
    this.isLoading = true;
    this.authService.getCurrentUserProfile().subscribe({
      next: (profile) => {
        this.userProfile = profile;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Failed to load profile';
        this.isLoading = false;

        this.snackBar.open(this.errorMessage, 'Close', {
          duration: 4000,
          panelClass: ['snackbar-error'],
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      }
    });
  }
}
