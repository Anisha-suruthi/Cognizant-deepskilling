import React from 'react';

function BookDetails(props) {
  const bookdet = props.books && props.books.length > 0 ? (
    <div className="book-list">
      {props.books.map((book) => (
        <div key={book.id}>
          <h3>{book.bname}</h3>
          <h4>{book.price}</h4>
        </div>
      ))}
    </div>
  ) : (
    <p>No books available.</p>
  );

  return (
    <div className="column">
      <h2>Book Details</h2>
      {bookdet}
    </div>
  );
}

export default BookDetails;