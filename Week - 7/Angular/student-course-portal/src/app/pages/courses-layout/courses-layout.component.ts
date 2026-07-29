import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-courses-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <!-- 72. Nested router outlet for courses feature child routes -->
    <div class="courses-layout-wrapper">
      <router-outlet></router-outlet>
    </div>
  `
})
export class CoursesLayoutComponent {}
