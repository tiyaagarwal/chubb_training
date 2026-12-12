import { Component } from '@angular/core';
import { EmployeeForm } from './employee-form/employee-form';

@Component({
  imports: [EmployeeForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
