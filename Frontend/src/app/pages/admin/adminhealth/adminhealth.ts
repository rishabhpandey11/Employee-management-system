
import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../core/adminservices/admin';
import { CommonModule } from '@angular/common';

import { MatButton } from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-adminhealth',
  imports: [CommonModule, MatCardModule, MatButton],
  templateUrl: './adminhealth.html',
  styleUrl: './adminhealth.css'
})
export class Adminhealth {
  healthData: any;

  constructor(private healthService: AdminService) {}

  ngOnInit(): void {
    this.healthService.getSystemHealth().subscribe({
      next: (data) => {
        this.healthData = data;
      },
      error: (err) => {
        console.error('Health check failed:', err.message);
      }
    });
  }
}
