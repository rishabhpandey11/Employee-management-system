import { Component } from '@angular/core';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
// Angular Material modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import {MatTooltipModule} from '@angular/material/tooltip';

import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../core/auth/auth';

@Component({
  selector: 'app-menubar',
  imports: [
    FormsModule,
    MatTooltipModule,
    ReactiveFormsModule,
    RouterModule,
    CommonModule,
    // Angular Material modules
    MatToolbarModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatBadgeModule,

  ],
  templateUrl: './menubar.html',
  styleUrl: './menubar.css'
})
export class Menubar {
 isMobile = false;

   // Menu items available for sidenav, why? easily editable code for buttons on sidebar
  menuItems = [
    {
      icon: 'home', // Icon for the 'Home' menu item. where to get? Material Icon just google it and there are plenty of icons
      label: 'Home',     // Label for the 'Home' menu item
      route: 'home'      // Route to navigate to when 'Home' is clicked
    },
     {
      icon: 'leaderboard',      // Icon for the 'Analytics' menu item
      label: 'Analytics',// Label for the 'Analytics' menu item
      route: 'analytics' // Route to navigate to when 'Analytics' is clicked
    },
     {
      icon: 'info',      // Icon for the 'Analytics' menu item
      label: 'About',// Label for the 'Analytics' menu item
      route: 'about' // Route to navigate to when 'Analytics' is clicked
    },
  ]; 

  badgevisible = false;

  badgevisibility() {
    this.badgevisible = !this.badgevisible;
  }
 constructor(
    private breakpointObserver: BreakpointObserver,

    private authService : AuthService,
    // injected to manage login, logout, and token operations
    private router: Router,                 // injected to navigate between routes (e.g., redirect to login or dashboard)
    private snackBar: MatSnackBar           // injected to display user friendly confirmation messages (e.g., success or error notifications) during logged in or logged out
  ) { }
  

    ngOnInit() {
    this.breakpointObserver.observe([Breakpoints.Handset]).subscribe(result => {
      this.isMobile = result.matches;
    });
  }

    // Logout method. Note:  in this snippet, snackbar is used for good user experience, the business logic for logout is in core/auth/auth.service
  logoutUser(): void {
    this.authService.logout().subscribe((success) => {  // Call logout method from AuthService
      if (success) {
        // If logout is successful, show success notification
        this.snackBar.open('You have been logged out!', 'Close', {
          duration: 1000,                          // Duration of the snack bar
          panelClass: ['snackbar-success'],        // CSS class for success styling
          horizontalPosition: 'center',            // Position horizontally
          verticalPosition: 'top',                 // Position vertically
        });
      } else {
        // If logout fails, show an error notification
        this.snackBar.open('Logout failed on server, but you are signed out locally.', 'Close', {
          duration: 1000,                          // Duration of the snack bar
          panelClass: ['snackbar-error'],          // CSS class for error styling
          horizontalPosition: 'center',            // Position horizontally
          verticalPosition: 'top',                 // Position vertically
        });
      }

      // After logout, navigate to the home page (or any desired route)
      this.router.navigateByUrl('/login'); 
    });
  }
}
