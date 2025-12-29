import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const UpdateAvailability = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBookById, updateBookAvailability } = useBooks();
  const book = getBookById(id);
  const [availability, setAvailability] = useState(book?.availability || 'Available');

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

  const handleSubmit = (e) => {
    e.preventDefault();
    updateBookAvailability(parseInt(id), availability);
    navigate(`/book/${id}`);
  };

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
    backgroundColor: '#f9fafb',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    textAlign: 'center',
    border: '1px solid #e5e7eb'
  };

  const radioGroupStyle = {
    margin: '1.5rem 0'
  };

  const radioOptionStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem',
    margin: '0.5rem 0',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    cursor: 'pointer'
  };

  const radioInputStyle = {
    marginRight: '0.75rem'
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
      <h1 style={titleStyle}>Update Status</h1>
      <div style={bookInfoStyle}>
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{book.title}</h3>
        <p style={{ margin: 0, color: '#6b7280' }}>by {book.author}</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div style={radioGroupStyle}>
          <div 
            style={{
              ...radioOptionStyle,
              borderColor: availability === 'Available' ? '#10b981' : '#d1d5db',
              backgroundColor: availability === 'Available' ? '#f0fdf4' : 'white'
            }}
            onClick={() => setAvailability('Available')}
          >
            <input
              type="radio"
              value="Available"
              checked={availability === 'Available'}
              onChange={(e) => setAvailability(e.target.value)}
              style={radioInputStyle}
            />
            <div>
              <strong style={{ color: '#059669' }}>Available</strong>
              <p style={{ margin: '0.25rem 0 0 0', color: '#6b7280', fontSize: '0.875rem' }}>
                Book is available for checkout
              </p>
            </div>
          </div>
          <div 
            style={{
              ...radioOptionStyle,
              borderColor: availability === 'Checked Out' ? '#ef4444' : '#d1d5db',
              backgroundColor: availability === 'Checked Out' ? '#fef2f2' : 'white'
            }}
            onClick={() => setAvailability('Checked Out')}
          >
            <input
              type="radio"
              value="Checked Out"
              checked={availability === 'Checked Out'}
              onChange={(e) => setAvailability(e.target.value)}
              style={radioInputStyle}
            />
            <div>
              <strong style={{ color: '#dc2626' }}>Checked Out</strong>
              <p style={{ margin: '0.25rem 0 0 0', color: '#6b7280', fontSize: '0.875rem' }}>
                Book is currently borrowed
              </p>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <button 
            type="submit" 
            style={buttonStyle('#10b981')}
          >
            Update Status
          </button>
          <Link 
            to={`/book/${id}`}
            style={buttonStyle('#6b7280')}
          >
            Back to Book
          </Link>
        </div>
      </form>
    </div>
  );
};

export default UpdateAvailability;