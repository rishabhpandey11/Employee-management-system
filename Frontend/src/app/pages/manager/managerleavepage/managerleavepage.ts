import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManagerService } from '../../../core/managerservices/manager';
import { Leave } from '../../../core/models/leave.model';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Approvedleavetable } from "../approvedleavetable/approvedleavetable";
import { Rejectedleavetable } from '../rejectedleavetable/rejectedleavetable';

@Component({
  selector: 'app-managerleavepage',
  standalone: true,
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
    Approvedleavetable,
    Rejectedleavetable
],
  templateUrl: './managerleavepage.html',
  styleUrls: ['./managerleavepage.css']
})
export class Managerleavepage implements OnInit {

  displayedColumns: string[] = ['fullName','email', 'fromDate', 'toDate', 'reason', 'status', 'actions'];
  dataSource = new MatTableDataSource<Leave>();
  isLoading = false;
  errorMessage = '';

  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  constructor(
    private managerService: ManagerService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadLeaves();
  }

  loadLeaves(): void {
    this.isLoading = true;
    this.managerService.getLeave().subscribe({
      next: (leaves) => {
        this.dataSource.data = leaves;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.message || 'Failed to load leave requests.';
        this.snackBar.open(this.errorMessage, 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  approveLeaveRequest(leaveId: string): void {
  this.managerService.approveLeave(leaveId).subscribe({
    next: (updatedLeave) => {
      this.snackBar.open('Leave approved successfully', 'Close', { duration: 3000 });
      this.loadLeaves(); // Reload the list
    },
    error: (err) => {
      this.snackBar.open(err.message || 'Failed to approve leave', 'Close', { duration: 3000 });
    }
  });
}

 RejectLeaveRequest(leaveId: string): void {
  this.managerService.rejectLeave(leaveId).subscribe({
    next: (updatedLeave) => {
      this.snackBar.open('Leave Rejected successfully', 'Close', { duration: 3000 });
      this.loadLeaves(); // Reload the list
    },
    error: (err) => {
      this.snackBar.open(err.message || 'Failed to approve leave', 'Close', { duration: 3000 });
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
