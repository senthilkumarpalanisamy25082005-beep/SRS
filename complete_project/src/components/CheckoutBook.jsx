import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const CheckoutBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBookById, checkoutBook, currentMember } = useBooks();
  const book = getBookById(id);
  const [confirmCheckout, setConfirmCheckout] = useState(false);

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

  if (book.availability !== 'Available') {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Book is not available for checkout</h2>
        <Link to={`/book/${id}`} style={{ color: '#2563eb', textDecoration: 'none' }}>
          ← Back to Book Details
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    const success = checkoutBook(parseInt(id), currentMember.name);
    if (success) {
      navigate(`/book/${id}`);
    }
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
    backgroundColor: '#f0fdf4',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    textAlign: 'center',
    border: '1px solid #bbf7d0'
  };

  const memberInfoStyle = {
    backgroundColor: '#f3f4f6',
    padding: '1rem',
    borderRadius: '6px',
    marginBottom: '1.5rem'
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

  const infoBoxStyle = {
    backgroundColor: '#fef3c7',
    padding: '1rem',
    borderRadius: '6px',
    marginBottom: '1.5rem',
    border: '1px solid #fbbf24'
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Checkout Book</h1>
      <div style={bookInfoStyle}>
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{book.title}</h3>
        <p style={{ margin: 0, color: '#6b7280' }}>by {book.author}</p>
      </div>
      
      <div style={memberInfoStyle}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151' }}>Member Information</h4>
        <p style={{ margin: '0.25rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <strong>Member ID:</strong> {currentMember.memberId}
          <button
            onClick={() => navigator.clipboard.writeText(currentMember.memberId)}
            style={{
              backgroundColor: '#e5e7eb',
              color: '#374151',
              border: 'none',
              padding: '0.25rem 0.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.75rem'
            }}
            title="Copy Member ID"
          >
            Copy
          </button>
        </p>
        <p style={{ margin: '0.25rem 0' }}>
          <strong>Name:</strong> {currentMember.name}
        </p>
        <p style={{ margin: '0.25rem 0' }}>
          <strong>Email:</strong> {currentMember.email}
        </p>
        <p style={{ margin: '0.25rem 0' }}>
          <strong>Member since:</strong> {new Date(currentMember.membershipDate).toLocaleDateString()}
        </p>
      </div>
      
      <div style={infoBoxStyle}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#92400e' }}>Loan Information</h4>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>
          • Loan period: 15 days
        </p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>
          • Due date: {new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toLocaleDateString()}
        </p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>
          • Please return the book on time to avoid late fees
        </p>
      </div>

      {!confirmCheckout ? (
        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={() => setConfirmCheckout(true)}
            style={buttonStyle('#10b981')}
          >
            Proceed to Checkout
          </button>
          <Link 
            to={`/book/${id}`}
            style={buttonStyle('#6b7280')}
          >
            Cancel
          </Link>
        </div>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <p style={{ marginBottom: '1rem', color: '#374151' }}>
            Are you sure you want to checkout this book?
          </p>
          <button 
            onClick={handleCheckout}
            style={buttonStyle('#10b981')}
          >
            Confirm Checkout
          </button>
          <button 
            onClick={() => setConfirmCheckout(false)}
            style={buttonStyle('#6b7280')}
          >
            Go Back
          </button>
        </div>
      )}
    </div>
  );
};

export default CheckoutBook;