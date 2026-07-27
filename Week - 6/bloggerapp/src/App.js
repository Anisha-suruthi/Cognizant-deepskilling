import React, { useState } from 'react';
import CourseDetails from './components/CourseDetails';
import BookDetails from './components/BookDetails';
import BlogDetails from './components/BlogDetails';
import './App.css';

function App() {
  // Sample Data
  const courses = [
    { id: 1, cname: 'Angular', date: '4/5/2021' },
    { id: 2, cname: 'React', date: '6/3/20201' },
  ];

  const books = [
    { id: 1, bname: 'Master React', price: 670 },
    { id: 2, bname: 'Deep Dive into Angular 11', price: 800 },
    { id: 3, bname: 'Mongo Essentials', price: 450 },
  ];

  const blogs = [
    {
      id: 1,
      title: 'React Learning',
      author: 'Stephen Biz',
      content: 'Welcome to learning React!',
    },
    {
      id: 2,
      title: 'Installation',
      author: 'Schewzdenier',
      content: 'You can install React from npm.',
    },
  ];

  // State to toggle rendering conditionally
  const [showCourses, setShowCourses] = useState(true);

  return (
    <div className="app-container">
      <div className="controls">
        <button onClick={() => setShowCourses(!showCourses)}>
          Toggle Course Details ({showCourses ? 'Hide' : 'Show'})
        </button>
      </div>

      <div className="content-grid">
        <CourseDetails courses={courses} showCourses={showCourses} />
        <BookDetails books={books} />
        <BlogDetails blogs={blogs} viewMode="full" />
      </div>
    </div>
  );
}

export default App;