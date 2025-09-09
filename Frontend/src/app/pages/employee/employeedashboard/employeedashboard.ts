import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Router for navigation
import { MatToolbarModule } from '@angular/material/toolbar'; // Material toolbar UI component
import { MatSidenavModule } from '@angular/material/sidenav'; // Material sidenav UI component
import { MatIconModule } from '@angular/material/icon'; // Material icons
import { MatListModule } from '@angular/material/list'; // Material list UI component
import { MatButtonModule } from '@angular/material/button'; // Material button UI component
import { CommonModule } from '@angular/common'; // Common Angular directives (e.g., ngIf, ngFor)
import { MatTooltipModule } from '@angular/material/tooltip'; // Material tooltip UI component
import { Router } from '@angular/router'; // Angular router for navigating to different routes
import { MatSnackBar } from '@angular/material/snack-bar'; // Material snackbar for notifications
import { AuthService } from '../../../core/auth/auth';

@Component({
  selector: 'app-employeedashboard',
 imports: [                 // Modules imported to this standalone component
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    MatButtonModule,
    MatTooltipModule,
  ],
  templateUrl: './employeedashboard.html',
  styleUrl: './employeedashboard.css'
})
export class Employeedashboard {

isMobile = false ;
 // Menu items available for sidenav, why? easily editable code for buttons on sidebar
  menuItems = [
   
     {
      icon: 'assignment',      // Icon for the 'Analytics' menu item
      label: 'Task',// Label for the 'Analytics' menu item
      route: 'employeetask' // Route to navigate to when 'Analytics' is clicked
    },
     {
      icon: 'contact_mail',      // Icon for the 'Analytics' menu item
      label: 'Leave',// Label for the 'Analytics' menu item
      route: 'employeeleave' // Route to navigate to when 'Analytics' is clicked
    },
  ];

 constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.snackBar.open('Logged out successfully.', 'Close', { duration: 3000 });
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Logout failed:', err);
        this.snackBar.open('Logout failed. Redirecting to login.', 'Close', { duration: 3000 });
        this.router.navigate(['/login']);
      }
    });
  }
}
