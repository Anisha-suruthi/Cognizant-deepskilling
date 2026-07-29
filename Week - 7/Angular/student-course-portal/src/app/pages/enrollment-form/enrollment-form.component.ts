import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enrollment-form.component.html',
  styleUrl: './enrollment-form.component.css'
})
export class EnrollmentFormComponent {
  // 39. Form model properties for ngModel two-way binding
  studentName: string = '';
  studentEmail: string = '';
  courseId: number | null = null;
  preferredSemester: string = 'Odd';
  agreeToTerms: boolean = false;

  // 46. Submission state flag for success alert
  submitted: boolean = false;

  /**
   * FORM STATE COMMENTS (Hands-On 4 Task 2 Hint):
   * 1. touched: true once the user has focused and blurred (left) the input field.
   *    We use touched for showing validation error messages so errors appear after user interaction,
   *    rather than while typing or on initial form render.
   * 2. dirty: true once the user has changed the control value in the UI.
   * 3. Angular automatically appends CSS classes to controls:
   *    - ng-valid / ng-invalid (validation state)
   *    - ng-pristine / ng-dirty (modified state)
   *    - ng-touched / ng-untouched (visited state)
   */

  // 40 & 46. Submit handler
  onSubmit(form: NgForm): void {
    console.log('Template-Driven Form submitted!');
    console.log('Form Value:', form.value);
    console.log('Form Valid State:', form.valid);

    if (form.valid) {
      this.submitted = true;
    }
  }

  // 47. Reset form handler
  onReset(form: NgForm): void {
    form.resetForm({
      preferredSemester: 'Odd',
      agreeToTerms: false
    });
    this.submitted = false;
  }
}
