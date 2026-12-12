import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {

  employeeName = '';
  email = '';
  department = 'IT';
  salary: number | null = null;

  departments = ['IT', 'HR', 'Finance', 'Sales'];

  submitted = false;

  registerEmployee() {
    this.submitted = true;
  }

}
