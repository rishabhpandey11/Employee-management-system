import { Employee } from './employee.model';

export interface Task {
  _id?: string;
  title: string;
  description: string;
  assignedBy: string | Employee;  // agar backend populated toh object, warna id string
  assignedTo: string | Employee;  // <-- yahan change kiya
  department: 'IT' | 'Management' | 'HR' | 'Marketing';
  status: 'assigned' | 'in-progress' | 'completed' | 'rejected';
  dueDate: string;   // ISO date string
  createdAt?: string;
  updatedAt?: string;
}