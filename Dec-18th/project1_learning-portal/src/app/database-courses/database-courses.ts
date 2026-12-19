import { Component, inject } from '@angular/core';
import { CoursesService } from '../courses-service';

@Component({
  imports: [],
  selector: 'app-database-courses',
  styleUrl: './database-courses.css',
  templateUrl: './database-courses.html',
})
export class DatabaseCourses {
  coursesService = inject(CoursesService);

  courses = this.coursesService.getByCategory('Database');
}
