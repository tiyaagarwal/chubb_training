import { Component, inject } from '@angular/core';
import { CoursesService } from '../courses-service';

@Component({
  imports: [],
  selector: 'app-cloud-courses',
  styleUrl: './cloud-courses.css',
  templateUrl: './cloud-courses.html',
})
export class CloudCourses {
  coursesService = inject(CoursesService);

  courses = this.coursesService.getByCategory('Cloud');
}
