import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee/employee';
import { EmployeeDetails } from './employee-details/employee-details';
import { EmployeeComm } from './employee-comm/employee-comm';

@Component({
  imports: [RouterOutlet, Employee, EmployeeDetails, EmployeeComm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-app');

  name = 'Rahul Sharma';
  salary = 85000;
  department = 'IT';

  updateSalary(newSalary: number) {
    this.salary = newSalary;
  }
}
