import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CourseState } from './course.reducer';

// 95. Feature Selector
export const selectCourseState = createFeatureSelector<CourseState>('course');

// 95. Memoized Selectors
export const selectAllCourses = createSelector(
  selectCourseState,
  (state: CourseState) => state ? state.courses : []
);

export const selectCoursesLoading = createSelector(
  selectCourseState,
  (state: CourseState) => state ? state.loading : false
);

export const selectCoursesError = createSelector(
  selectCourseState,
  (state: CourseState) => state ? state.error : null
);
