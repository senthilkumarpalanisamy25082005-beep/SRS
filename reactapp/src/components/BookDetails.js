import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const BookDetails = () => {
  const { id } = useParams();
  const { getBookById } = useBooks();
  const book = getBookById(id);

  if (!book) {
    return <div>Book not found</div>;
  }

  return (
    <div>
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>Availability: {book.availability}</p>
      <Link to={`/update/${book.id}`}>Update Availability</Link>
      <br />
      <Link to="/">Book List</Link>
    </div>
  );
};

export default BookDetails;