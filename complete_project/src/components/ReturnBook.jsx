import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const ReturnBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBookById, returnBook, getDaysUntilDue } = useBooks();
  const book = getBookById(id);

  if (!book) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Book not found</h2>
        <Link to="/" style={{ color: '#2563eb', textDecoration: 'none' }}>
          ← Back to Book List
        </Link>
      </div>
    );
  }

  if (book.availability !== 'Checked Out') {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Book is not checked out</h2>
        <Link to={`/book/${id}`} style={{ color: '#2563eb', textDecoration: 'none' }}>
          ← Back to Book Details
        </Link>
      </div>
    );
  }

  const handleReturn = () => {
    returnBook(parseInt(id));
    navigate(`/book/${id}`);
  };

  const daysLeft = getDaysUntilDue(book.returnDate);

  const containerStyle = {
    maxWidth: '500px',
    margin: '0 auto',
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  const titleStyle = {
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: '2rem',
    fontSize: '1.875rem',
    fontWeight: '600'
  };

  const bookInfoStyle = {
    backgroundColor: '#fef2f2',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    textAlign: 'center',
    border: '1px solid #fecaca'
  };

  const borrowerInfoStyle = {
    backgroundColor: '#f3f4f6',
    padding: '1rem',
    borderRadius: '6px',
    marginBottom: '1.5rem'
  };

  const dueDateStyle = (daysLeft) => {
    let color = '#059669';
    let bgColor = '#f0fdf4';
    if (daysLeft <= 3) {
      color = '#dc2626';
      bgColor = '#fef2f2';
    } else if (daysLeft <= 7) {
      color = '#d97706';
      bgColor = '#fffbeb';
    }
    
    return {
      color: color,
      backgroundColor: bgColor,
      padding: '0.5rem',
      borderRadius: '4px',
      fontWeight: '600',
      display: 'inline-block',
      marginTop: '0.5rem'
    };
  };

  const buttonStyle = (bgColor) => ({
    padding: '0.75rem 1.5rem',
    backgroundColor: bgColor,
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    marginRight: '1rem',
    fontWeight: '500',
    cursor: 'pointer'
  });

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Return Book</h1>
      <div style={bookInfoStyle}>
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{book.title}</h3>
        <p style={{ margin: 0, color: '#6b7280' }}>by {book.author}</p>
      </div>
      
      <div style={borrowerInfoStyle}>
        <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151' }}>Loan Details</h4>
        <p style={{ margin: '0.25rem 0' }}>
          <strong>Borrowed by:</strong> {book.borrower}
        </p>
        <p style={{ margin: '0.25rem 0' }}>
          <strong>Borrowed on:</strong> {new Date(book.borrowDate).toLocaleDateString()}
        </p>
        <p style={{ margin: '0.25rem 0' }}>
          <strong>Due date:</strong> {new Date(book.returnDate).toLocaleDateString()}
        </p>
        {daysLeft !== null && (
          <div style={dueDateStyle(daysLeft)}>
            {daysLeft > 0 
              ? `${daysLeft} days remaining` 
              : daysLeft === 0 
              ? 'Due today!' 
              : `${Math.abs(daysLeft)} days overdue!`
            }
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button 
          onClick={handleReturn}
          style={buttonStyle('#dc2626')}
        >
          Confirm Return
        </button>
        <Link 
          to={`/book/${id}`}
          style={buttonStyle('#6b7280')}
        >
          Cancel
        </Link>
      </div>
    </div>
  );
};

export default ReturnBook;