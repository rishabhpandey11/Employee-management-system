


import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButton } from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { AdminService } from '../../../core/adminservices/admin';
import { MatSnackBar } from '@angular/material/snack-bar';

interface User {
  _id: string;
  fullName: string;
  email: string;
  role: string;
  avatar : string;
 
}

@Component({
  selector: 'app-verifieduserscomponent',
  templateUrl: './verifieduserscomponent.html',
  styleUrls: ['./verifieduserscomponent.css'],
   imports: [ CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatButton,
    MatCardModule,

  ],
})
export class Verifieduserscomponent implements OnInit {
 displayedColumns: string[] = ['fullName', 'email', 'role','avatar'];
  dataSource = new MatTableDataSource<User>();
  isLoading = false;
  errorMessage = '';

  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  constructor(
    private adminService: AdminService,
    private snackBar: MatSnackBar,
      
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    
  }

  loadUsers(): void {
    this.isLoading = true;
    this.adminService.getVerifiedUsers().subscribe({
      next: (users) => {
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

  


  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}


