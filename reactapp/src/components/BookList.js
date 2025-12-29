import React from 'react';
import { Link } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const BookList = () => {
  const { books } = useBooks();

  return (
    <div>
      <h1>Book List</h1>
      <div>
        {books.map(book => (
          <div key={book.id}>
            <Link to={`/book/${book.id}`}>{book.title}</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;