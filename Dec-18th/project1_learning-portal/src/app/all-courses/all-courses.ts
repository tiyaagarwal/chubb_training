import { Component, inject } from '@angular/core';
import { CoursesService } from '../courses-service';

@Component({
  imports: [],
  selector: 'app-all-courses',
  styleUrl: './all-courses.css',
  templateUrl: './all-courses.html',
})
export class AllCourses {
  coursesService = inject(CoursesService);

  courses = this.coursesService.getAll();
}
