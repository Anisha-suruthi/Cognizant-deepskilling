import React from 'react';

function CourseDetails({ courses, showCourses }) {
  if (!showCourses) {
    return (
      <div className="column">
        <h2>Course Details</h2>
        <p>No courses available at the moment.</p>
      </div>
    );
  }
  let courseContent;
  if (courses && courses.length > 0) {
    courseContent = courses.map((course) => (
      <div key={course.id}>
        <h3>{course.cname}</h3>
        <p><strong>{course.date}</strong></p>
      </div>
    ));
  } else {
    courseContent = <p>No course items to render.</p>;
  }

  return (
    <div className="column">
      <h2>Course Details</h2>
      {courseContent}
    </div>
  );
}

export default CourseDetails;