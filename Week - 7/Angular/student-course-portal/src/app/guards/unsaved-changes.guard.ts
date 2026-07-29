import { CanDeactivateFn } from '@angular/router';
import { ReactiveEnrollmentFormComponent } from '../pages/reactive-enrollment-form/reactive-enrollment-form.component';

/**
 * 77. UnsavedChangesGuard CanDeactivate implementation
 * Prevents accidental loss of form data when navigating away from dirty forms.
 */
export const unsavedChangesGuard: CanDeactivateFn<ReactiveEnrollmentFormComponent> = (component) => {
  if (component.enrollForm && component.enrollForm.dirty && !component.submitted) {
    return window.confirm('You have unsaved changes in your enrollment form. Are you sure you want to leave?');
  }
  return true;
};
