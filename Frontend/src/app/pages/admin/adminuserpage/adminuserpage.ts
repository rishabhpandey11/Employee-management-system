import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { AdminService } from '../../../core/adminservices/admin';
import { Verifieduserscomponent } from "../verifieduserscomponent/verifieduserscomponent";
import { RoleAssignDialogComponent } from '../roleassigndialogcomponent/roleassigndialogcomponent';

interface User {
  _id: string;
  fullName: string;
  email: string;
  role: string;
  avatar: string;
  description?: string;
  selectedRole?: string;
}

@Component({
  selector: 'app-adminuserpage',
  standalone: true,
  templateUrl: './adminuserpage.html',
  styleUrls: ['./adminuserpage.css'],
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatSnackBarModule,
    Verifieduserscomponent,
    RoleAssignDialogComponent
  ]
})
export class Adminuserpage implements OnInit {
  displayedColumns: string[] = ['fullName', 'email', 'role', 'avatar', 'actions'];
  dataSource = new MatTableDataSource<User>();
  isLoading = false;
  errorMessage = '';

  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  constructor(
    private adminService: AdminService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.adminService.getUnverifiedUsers().subscribe({
      next: (users) => {
        users.forEach(user => user.selectedRole = user.role || 'employee');
        this.dataSource.data = users;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.message || 'Failed to load users.';
        this.isLoading = false;
      }
    });
  }

  openVerifyDialog(user: User): void {
    const dialogRef = this.dialog.open(RoleAssignDialogComponent, {
      width: '300px',
      data: { currentRole: user.role }
    });

    dialogRef.afterClosed().subscribe(selectedRole => {
      if (selectedRole) {
        this.verify(user._id, selectedRole);
      }
    });
  }

  verify(userId: string, role: string): void {
    this.adminService.verifyUser(userId, role).subscribe({
      next: () => {
        this.snackBar.open('User verified successfully!', 'Close', {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
        this.loadUsers();
      },
      error: (err) => {
        this.snackBar.open('Verification failed: ' + err.message, 'Close', {
          duration: 3000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}
