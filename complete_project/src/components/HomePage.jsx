import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const containerStyle = {
    textAlign: 'center',
    padding: '3rem 1rem',
    maxWidth: '800px',
    margin: '0 auto'
  };

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1rem'
  };

  const subtitleStyle = {
    fontSize: '1.25rem',
    color: '#6b7280',
    marginBottom: '3rem'
  };

  const buttonContainerStyle = {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: '3rem'
  };

  const buttonStyle = (bgColor) => ({
    padding: '1rem 2rem',
    backgroundColor: bgColor,
    color: 'white',
    textDecoration: 'none',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    minWidth: '150px',
    display: 'inline-block'
  });

  const featuresStyle = {
    backgroundColor: '#f9fafb',
    padding: '2rem',
    borderRadius: '8px',
    marginTop: '2rem'
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Public Library</h1>
      <p style={subtitleStyle}>
        Welcome to our digital library management system
      </p>
      
      <div style={buttonContainerStyle}>
        <Link 
          to="/login" 
          style={buttonStyle('#2563eb')}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
        >
          Member Login
        </Link>
        <Link 
          to="/register" 
          style={buttonStyle('#10b981')}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#059669'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#10b981'}
        >
          Register
        </Link>
      </div>

      <div style={featuresStyle}>
        <h3 style={{ color: '#1f2937', marginBottom: '1rem' }}>Library Services</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', textAlign: 'left' }}>
          <div>
            <h4 style={{ color: '#374151', margin: '0 0 0.5rem 0' }}>Book Borrowing</h4>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', margin: 0 }}>
              Borrow books for 15 days with easy renewal options
            </p>
          </div>
          <div>
            <h4 style={{ color: '#374151', margin: '0 0 0.5rem 0' }}>Digital Catalog</h4>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', margin: 0 }}>
              Browse our extensive collection of books online
            </p>
          </div>
          <div>
            <h4 style={{ color: '#374151', margin: '0 0 0.5rem 0' }}>Member Benefits</h4>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', margin: 0 }}>
              Free membership with access to all library resources
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;