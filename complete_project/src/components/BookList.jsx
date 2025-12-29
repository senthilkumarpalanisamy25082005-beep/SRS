import React from 'react';
import { Link } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const BookList = () => {
  const { books, getDaysUntilDue } = useBooks();

  const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '0 1rem'
  };

  const titleStyle = {
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: '2rem',
    fontSize: '2rem',
    fontWeight: '600'
  };

  const bookCardStyle = {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '1.5rem',
    margin: '1rem 0',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    transition: 'box-shadow 0.2s ease'
  };

  const bookTitleStyle = {
    color: '#1f2937',
    margin: '0 0 0.5rem 0',
    fontSize: '1.25rem',
    fontWeight: '600'
  };

  const statusStyle = (availability) => ({
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.875rem',
    fontWeight: '500',
    backgroundColor: availability === 'Available' ? '#dcfce7' : '#fee2e2',
    color: availability === 'Available' ? '#166534' : '#991b1b'
  });

  const borrowerInfoStyle = {
    backgroundColor: '#f3f4f6',
    padding: '0.75rem',
    borderRadius: '6px',
    marginTop: '0.75rem',
    fontSize: '0.875rem'
  };

  const dueDateStyle = (daysLeft) => {
    let color = '#059669'; // green for safe
    if (daysLeft <= 3) color = '#dc2626'; // red for urgent
    else if (daysLeft <= 7) color = '#d97706'; // orange for warning
    
    return {
      color: color,
      fontWeight: '600'
    };
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Book List</h1>
      <div>
        {books.map(book => {
          const daysLeft = getDaysUntilDue(book.returnDate);
          
          return (
            <div 
              key={book.id} 
              style={bookCardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
              }}
            >
              <Link 
                to={`/book/${book.id}`} 
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <h3 style={bookTitleStyle}>{book.title}</h3>
                <p style={{ color: '#6b7280', margin: '0.5rem 0' }}>by {book.author}</p>
                <span style={statusStyle(book.availability)}>
                  {book.availability}
                </span>
                
                {book.availability === 'Checked Out' && book.borrower && (
                  <div style={borrowerInfoStyle}>
                    <p style={{ margin: '0 0 0.25rem 0' }}>
                      <strong>Borrowed by:</strong> {book.borrower}
                    </p>
                    <p style={{ margin: '0 0 0.25rem 0' }}>
                      <strong>Borrowed on:</strong> {new Date(book.borrowDate).toLocaleDateString()}
                    </p>
                    <p style={{ margin: 0 }}>
                      <strong>Due date:</strong> {new Date(book.returnDate).toLocaleDateString()}
                      {daysLeft !== null && (
                        <span style={dueDateStyle(daysLeft)}>
                          {daysLeft > 0 
                            ? ` (${daysLeft} days left)` 
                            : daysLeft === 0 
                            ? ' (Due today!)' 
                            : ` (${Math.abs(daysLeft)} days overdue!)`
                          }
                        </span>
                      )}
                    </p>
                  </div>
                )}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BookList;