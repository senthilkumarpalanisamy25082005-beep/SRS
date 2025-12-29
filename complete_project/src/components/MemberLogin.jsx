import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const MemberLogin = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { loginMember } = useBooks();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/books';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    const member = loginMember(email.trim());
    if (member) {
      navigate(from, { replace: true });
    } else {
      setError('Member not found. Please check your email or register for membership.');
    }
  };

  const containerStyle = {
    maxWidth: '400px',
    margin: '2rem auto',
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

  const formGroupStyle = {
    marginBottom: '1.5rem'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    color: '#374151',
    fontWeight: '500'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '1rem',
    boxSizing: 'border-box'
  };

  const buttonStyle = {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    width: '100%',
    marginBottom: '1rem'
  };

  const errorStyle = {
    color: '#dc2626',
    fontSize: '0.875rem',
    marginTop: '0.5rem',
    padding: '0.5rem',
    backgroundColor: '#fef2f2',
    borderRadius: '4px',
    border: '1px solid #fecaca'
  };

  const linkStyle = {
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: '500'
  };

  const infoBoxStyle = {
    backgroundColor: '#f0f9ff',
    padding: '1rem',
    borderRadius: '6px',
    marginBottom: '1.5rem',
    border: '1px solid #bae6fd'
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Member Login</h1>
      
      <div style={infoBoxStyle}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#0369a1' }}>Demo Members</h4>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>
          • john.smith@email.com
        </p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>
          • jane.doe@email.com
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={formGroupStyle}>
          <label style={labelStyle}>
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            placeholder="Enter your email address"
            required
          />
        </div>
        
        {error && (
          <div style={errorStyle}>
            {error}
          </div>
        )}
        
        <button 
          type="submit" 
          style={buttonStyle}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
        >
          Login
        </button>
      </form>
      
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
          Not a member yet?{' '}
          <Link to="/register" style={linkStyle}>
            Register for membership
          </Link>
        </p>
      </div>
    </div>
  );
};

export default MemberLogin;