import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const BookDetails = () => {
  const { id } = useParams();
  const { getBookById, getDaysUntilDue } = useBooks();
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

  const daysLeft = getDaysUntilDue(book.returnDate);

  const containerStyle = {
    maxWidth: '700px',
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

  const bookCardStyle = {
    backgroundColor: '#f9fafb',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    border: '1px solid #e5e7eb'
  };

  const bookTitleStyle = {
    fontSize: '1.5rem',
    color: '#1f2937',
    margin: '0 0 1rem 0',
    fontWeight: '600'
  };

  const detailStyle = {
    fontSize: '1rem',
    margin: '0.5rem 0',
    color: '#4b5563'
  };

  const statusStyle = (availability) => ({
    display: 'inline-block',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    fontSize: '0.875rem',
    fontWeight: '500',
    backgroundColor: availability === 'Available' ? '#dcfce7' : '#fee2e2',
    color: availability === 'Available' ? '#166534' : '#991b1b',
    margin: '0.5rem 0'
  });

  const borrowerInfoStyle = {
    backgroundColor: '#fef3c7',
    padding: '1rem',
    borderRadius: '6px',
    marginTop: '1rem',
    border: '1px solid #fbbf24'
  };

  const dueDateStyle = (daysLeft) => {
    let color = '#059669';
    if (daysLeft <= 3) color = '#dc2626';
    else if (daysLeft <= 7) color = '#d97706';
    
    return {
      color: color,
      fontWeight: '600',
      fontSize: '1rem'
    };
  };

  const buttonStyle = (bgColor) => ({
    padding: '0.75rem 1.5rem',
    backgroundColor: bgColor,
    color: 'white',
    textDecoration: 'none',
    borderRadius: '6px',
    marginRight: '1rem',
    display: 'inline-block',
    fontWeight: '500'
  });

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Book Details</h1>
      <div style={bookCardStyle}>
        <h2 style={bookTitleStyle}>{book.title}</h2>
        <p style={detailStyle}><strong>Author:</strong> {book.author}</p>
        <p style={detailStyle}><strong>Status:</strong></p>
        <span style={statusStyle(book.availability)}>
          {book.availability}
        </span>
        
        {book.availability === 'Checked Out' && book.borrower && (
          <div style={borrowerInfoStyle}>
            <h4 style={{ margin: '0 0 0.75rem 0', color: '#92400e' }}>Borrowing Information</h4>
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
              <p style={{ margin: '0.5rem 0 0 0' }}>
                <strong>Status:</strong>
                <span style={dueDateStyle(daysLeft)}>
                  {daysLeft > 0 
                    ? ` ${daysLeft} days remaining` 
                    : daysLeft === 0 
                    ? ' Due today!' 
                    : ` ${Math.abs(daysLeft)} days overdue!`
                  }
                </span>
              </p>
            )}
          </div>
        )}
      </div>
      <div style={{ textAlign: 'center' }}>
        {book.availability === 'Available' ? (
          <Link 
            to={`/checkout/${book.id}`}
            style={buttonStyle('#10b981')}
          >
            Checkout Book
          </Link>
        ) : (
          <Link 
            to={`/return/${book.id}`}
            style={buttonStyle('#dc2626')}
          >
            Return Book
          </Link>
        )}
        <Link 
          to="/"
          style={buttonStyle('#6b7280')}
        >
          Back to List
        </Link>
      </div>
    </div>
  );
};

export default BookDetails;