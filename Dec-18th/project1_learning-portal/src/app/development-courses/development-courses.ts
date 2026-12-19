import { Component, inject } from '@angular/core';
import { CoursesService } from '../courses-service';

@Component({
  imports: [],
  selector: 'app-development-courses',
  styleUrl: './development-courses.css',
  templateUrl: './development-courses.html',
})
export class DevelopmentCourses {
  coursesService = inject(CoursesService);

  courses = this.coursesService.getByCategory('Development');
}
