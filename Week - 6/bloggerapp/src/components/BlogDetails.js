import React from 'react';

function BlogDetails({ blogs, viewMode }) {
  const renderBlogsByMode = () => {
    switch (viewMode) {
      case 'compact':
        return blogs.map((blog) => (
          <div key={blog.id}>
            <h3>{blog.title}</h3>
          </div>
        ));
      case 'full':
      default:
        return blogs.map((blog) => (
          <div key={blog.id}>
            <h3>{blog.title}</h3>
            <h4>{blog.author}</h4>
            <p>{blog.content}</p>
          </div>
        ));
    }
  };

  return (
    <div className="column">
      <h2>Blog Details</h2>
      {!blogs || blogs.length === 0 && <p>No blogs to display.</p>}
      {blogs && blogs.length > 0 && renderBlogsByMode()}
    </div>
  );
}

export default BlogDetails;