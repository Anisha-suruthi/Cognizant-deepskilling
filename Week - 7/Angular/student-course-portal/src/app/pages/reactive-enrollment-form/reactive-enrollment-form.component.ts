import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  ReactiveFormsModule, 
  FormBuilder, 
  FormGroup, 
  FormArray, 
  FormControl, 
  Validators, 
  AbstractControl, 
  ValidationErrors 
} from '@angular/forms';

/**
 * 53. Custom Synchronous Validator: noCourseCode
 * Checks if the input control value starts with disallowed prefix 'XX'.
 * Returns { noCourseCode: true } if invalid, otherwise null.
 */
export function noCourseCode(control: AbstractControl): ValidationErrors | null {
  const val = control.value ? String(control.value) : '';
  if (val.toUpperCase().startsWith('XX')) {
    return { noCourseCode: true };
  }
  return null;
}

/**
 * 55. Custom Asynchronous Validator: simulateEmailCheck
 * Simulates an asynchronous backend API request that checks if an email is already taken.
 * Returns a Promise that resolves after 800ms delay.
 * Returns { emailTaken: true } if email contains 'test@', else null.
 */
export function simulateEmailCheck(control: AbstractControl): Promise<ValidationErrors | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const email = control.value ? String(control.value).toLowerCase() : '';
      if (email.includes('test@')) {
        resolve({ emailTaken: true });
      } else {
        resolve(null);
      }
    }, 800);
  });
}

@Component({
  selector: 'app-reactive-enrollment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-enrollment-form.component.html',
  styleUrl: './reactive-enrollment-form.component.css'
})
export class ReactiveEnrollmentFormComponent implements OnInit {
  enrollForm!: FormGroup;
  submitted: boolean = false;

  // 49. Inject FormBuilder in constructor
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // 49, 53, 55, 56. Define reactive form group structure with controls, custom sync & async validators, and FormArray
    this.enrollForm = this.fb.group({
      studentName: ['', [Validators.required, Validators.minLength(3)]],
      // 55. simulateEmailCheck passed as 3rd parameter (Async Validator array)
      studentEmail: ['', [Validators.required, Validators.email], [simulateEmailCheck]],
      // 53. noCourseCode passed as sync validator
      courseId: [null, [Validators.required, noCourseCode]],
      preferredSemester: ['Odd', Validators.required],
      agreeToTerms: [false, Validators.requiredTrue],
      // 56. FormArray for dynamic additional courses
      additionalCourses: this.fb.array([])
    });
  }

  // 57. Typed Getter for FormArray
  /**
   * TYPED GETTER EXPLANATION (Hands-On 5 Step 57):
   * Creating a typed getter function for the FormArray (`additionalCourses`) is superior to inline casting in the template because:
   * 1. It provides strong TypeScript type safety and full IDE auto-completion.
   * 2. It avoids expensive and repetitive `as FormArray` type assertions inside HTML templates.
   * 3. It encapsulates form structure logic cleanly within the TypeScript component class.
   */
  get additionalCourses(): FormArray {
    return this.enrollForm.get('additionalCourses') as FormArray;
  }

  // Helper method to cast AbstractControl inside FormArray loop to FormControl
  getFormControl(control: AbstractControl): FormControl {
    return control as FormControl;
  }

  // 56. Add dynamic course control to FormArray
  addCourse(): void {
    this.additionalCourses.push(this.fb.control('', Validators.required));
  }

  // 56. Remove dynamic course control from FormArray by index
  removeCourse(index: number): void {
    this.additionalCourses.removeAt(index);
  }

  // 51 & 52. Form submission handler
  /**
   * VALUE VS GETRAWVALUE EXPLANATION (Hands-On 5 Step 52):
   * - `enrollForm.value`: Returns an object containing values of only ENABLED form controls.
   *   Any disabled controls in the FormGroup are automatically EXCLUDED from the output object.
   * - `enrollForm.getRawValue()`: Returns an object containing values of ALL form controls regardless of whether
   *   they are enabled or disabled. This is essential when sending complete form payloads to backend APIs.
   */
  onSubmit(): void {
    console.log('--- Reactive Form Submitted ---');
    console.log('enrollForm.value (enabled controls only):', this.enrollForm.value);
    console.log('enrollForm.getRawValue() (all controls including disabled):', this.enrollForm.getRawValue());
    console.log('enrollForm.valid:', this.enrollForm.valid);

    if (this.enrollForm.valid) {
      this.submitted = true;
    }
  }

  // Reset form handler
  onReset(): void {
    this.enrollForm.reset({
      preferredSemester: 'Odd',
      agreeToTerms: false
    });
    this.additionalCourses.clear();
    this.submitted = false;
  }
}
