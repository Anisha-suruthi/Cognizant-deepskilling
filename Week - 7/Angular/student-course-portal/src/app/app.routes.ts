import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CoursesLayoutComponent } from './pages/courses-layout/courses-layout.component';
import { CourseListComponent } from './pages/course-list/course-list.component';
import { CourseDetailComponent } from './pages/course-detail/course-detail.component';
import { StudentProfileComponent } from './pages/student-profile/student-profile.component';
import { EnrollmentFormComponent } from './pages/enrollment-form/enrollment-form.component';
import { ReactiveEnrollmentFormComponent } from './pages/reactive-enrollment-form/reactive-enrollment-form.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { authGuard } from './guards/auth.guard';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  
  // 72. Nested routes under /courses
  {
    path: 'courses',
    component: CoursesLayoutComponent,
    children: [
      { path: '', component: CourseListComponent },
      { path: ':id', component: CourseDetailComponent } // 69. Route parameter :id
    ]
  },

  // 73. Lazy Loading feature module routes
  {
    path: 'enroll-lazy',
    loadChildren: () => import('./features/enrollment/enrollment.routes').then(m => m.ENROLLMENT_ROUTES),
    canActivate: [authGuard]
  },

  // Direct routes with guards
  { 
    path: 'enroll', 
    component: EnrollmentFormComponent,
    canActivate: [authGuard] // 76. AuthGuard on /enroll
  },
  { 
    path: 'enroll-reactive', 
    component: ReactiveEnrollmentFormComponent,
    canActivate: [authGuard], // 76. AuthGuard
    canDeactivate: [unsavedChangesGuard] // 77. CanDeactivate Guard
  },
  { 
    path: 'profile', 
    component: StudentProfileComponent,
    canActivate: [authGuard] // 76. AuthGuard on /profile
  },

  // 68. Wildcard route MUST be last
  { path: '**', component: NotFoundComponent }
];
