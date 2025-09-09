import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import {
  MAT_DIALOG_DATA, 
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';


@Component({
  selector: 'app-role-assign-dialog',
  templateUrl: './roleassigndialogcomponent.html',
  styleUrls: ['./roleassigndialogcomponent.css'],
  imports: [CommonModule,
MatSelectModule,MatOptionModule, MatFormFieldModule,MatButtonModule,

    MatDialogActions,
    MatDialogClose,
    MatDialogContent,

    MatDialogTitle,],
})
export class RoleAssignDialogComponent {
  selectedRole: string;

  constructor(
    public dialogRef: MatDialogRef<RoleAssignDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { currentRole: string }
  ) {
    this.selectedRole = data.currentRole || 'employee';
  }

  onCancel() {
    this.dialogRef.close();
  }

  onSubmit() {
    this.dialogRef.close(this.selectedRole);
  }
}
