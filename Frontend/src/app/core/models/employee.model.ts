// src/app/models/employee.model.ts
export interface Employee {
  _id: string;
  fullName: string;
  email: string;
}

export interface EmployeeApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: Employee[]; 
}
