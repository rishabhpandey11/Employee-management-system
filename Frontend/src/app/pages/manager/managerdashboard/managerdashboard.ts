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
  selector: 'app-managerdashboard',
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
  templateUrl: './managerdashboard.html',
  styleUrl: './managerdashboard.css'
})
export class Managerdashboard {

  isMobile = false;
  // Menu items available for sidenav, why? easily editable code for buttons on sidebar
  menuItems = [
    {
      icon: 'home', // Icon for the 'Home' menu item. where to get? Material Icon just google it and there are plenty of icons
      label: 'Home',     // Label for the 'Home' menu item
      route: 'managerhome'      // Route to navigate to when 'Home' is clicked
    },
    {
      icon: 'assignment',      // Icon for the 'Analytics' menu item
      label: 'Create Task',// Label for the 'Analytics' menu item
      route: 'managertask' // Route to navigate to when 'Analytics' is clicked
    },
    {
      icon: 'format_list_numbered',      // Icon for the 'Analytics' menu item
      label: 'Task List',// Label for the 'Analytics' menu item
      route: 'managertasklist' // Route to navigate to when 'Analytics' is clicked
    },
    {
      icon: 'format_list_numbered',      // Icon for the 'Analytics' menu item
      label: 'All Tasks',// Label for the 'Analytics' menu item
      route: 'manageralltask' // Route to navigate to when 'Analytics' is clicked
    },
    {
      icon: 'contact_mail',      // Icon for the 'Analytics' menu item
      label: 'Leave',// Label for the 'Analytics' menu item
      route: 'managerleave' // Route to navigate to when 'Analytics' is clicked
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


