import React, { useState } from 'react';
import { Link, useParams, useHistory } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const UpdateAvailability = () => {
  const { id } = useParams();
  const { getBookById, updateBookAvailability } = useBooks();
  const book = getBookById(id);
  const [availability, setAvailability] = useState(book?.availability || 'Available');
  const history = useHistory();

  if (!book) {
    return <div>Book not found</div>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    updateBookAvailability(book.id, availability);
    history.push(`/book/${book.id}`);
  };

  return (
    <div>
      <h1>{book.title}</h1>
      <form onSubmit={handleSubmit}>
        <select value={availability} onChange={(e) => setAvailability(e.target.value)}>
          <option value="Available">Available</option>
          <option value="Checked Out">Checked Out</option>
        </select>
        <button type="submit">Update Availability</button>
      </form>
      <Link to={`/book/${book.id}`}>Back to Book</Link>
    </div>
  );
};

export default UpdateAvailability;