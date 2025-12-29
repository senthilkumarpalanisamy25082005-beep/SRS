import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const Navbar = () => {
  const location = useLocation();
  const { currentMember, logoutMember } = useBooks();

  const navStyle = {
    padding: '1rem 2rem',
    backgroundColor: '#2563eb',
    marginBottom: '2rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const leftSectionStyle = {
    display: 'flex',
    alignItems: 'center'
  };

  const rightSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  };

  const linkStyle = (path) => ({
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    marginRight: '1rem',
    borderRadius: '4px',
    backgroundColor: location.pathname === path ? 'rgba(255,255,255,0.2)' : 'transparent',
    fontWeight: '500'
  });

  const memberInfoStyle = {
    color: 'white',
    fontSize: '0.875rem',
    marginRight: '1rem'
  };

  const logoutButtonStyle = {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500'
  };

  const handleLogout = () => {
    logoutMember();
  };

  return (
    <nav style={navStyle}>
      <div style={leftSectionStyle}>
        <h2 style={{ color: 'white', margin: 0, marginRight: '2rem' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
            Library System
          </Link>
        </h2>
        {currentMember && (
          <>
            <Link to="/books" style={linkStyle('/books')}>
              Books
            </Link>
            <Link to="/add-book" style={linkStyle('/add-book')}>
              Add Book
            </Link>
          </>
        )}
      </div>
      
      <div style={rightSectionStyle}>
        {currentMember ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={memberInfoStyle}>
                {currentMember.name} (ID: {currentMember.memberId})
              </span>
              <button
                onClick={() => navigator.clipboard.writeText(currentMember.memberId)}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: 'none',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '0.75rem'
                }}
                title="Copy Member ID"
              >
                Copy
              </button>
            </div>
            <button 
              onClick={handleLogout}
              style={logoutButtonStyle}
              onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.3)'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle('/login')}>
              Login
            </Link>
            <Link to="/register" style={linkStyle('/register')}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;