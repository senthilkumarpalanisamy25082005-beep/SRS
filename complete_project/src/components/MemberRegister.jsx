import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const MemberRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [newMemberId, setNewMemberId] = useState('');
  const { addMember, loginMember } = useBooks();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/books';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const newMember = addMember(formData);
      setNewMemberId(newMember.memberId);
      setSuccess(true);
      
      setTimeout(() => {
        loginMember(newMember.email);
        navigate(from, { replace: true });
      }, 5000);
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  const containerStyle = {
    maxWidth: '500px',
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
    backgroundColor: '#10b981',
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

  const successStyle = {
    color: '#059669',
    fontSize: '0.875rem',
    marginTop: '0.5rem',
    padding: '0.5rem',
    backgroundColor: '#f0fdf4',
    borderRadius: '4px',
    border: '1px solid #bbf7d0',
    textAlign: 'center'
  };

  const linkStyle = {
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: '500'
  };

  const benefitsStyle = {
    backgroundColor: '#f0f9ff',
    padding: '1rem',
    borderRadius: '6px',
    marginBottom: '1.5rem',
    border: '1px solid #bae6fd'
  };

  const accessNoticeStyle = {
    backgroundColor: '#fef3c7',
    padding: '1rem',
    borderRadius: '6px',
    marginBottom: '1.5rem',
    border: '1px solid #fbbf24'
  };

  if (success) {
    return (
      <div style={containerStyle}>
        <div style={successStyle}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#059669' }}>Registration Successful!</h3>
          <p style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Your Member ID: <strong>{newMemberId}</strong>
            <button
              onClick={() => navigator.clipboard.writeText(newMemberId)}
              style={{
                backgroundColor: '#10b981',
                color: 'white',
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
          <p style={{ margin: 0 }}>
            Welcome to the library! You will be automatically logged in and redirected.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Library Membership Required</h1>
      
      <div style={accessNoticeStyle}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#92400e' }}>Access Restricted</h4>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          You need to be a library member to access books and library services. Please register below to continue.
        </p>
      </div>
      
      <div style={benefitsStyle}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#0369a1' }}>Membership Benefits</h4>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', fontSize: '0.875rem' }}>
          <li>Borrow up to 5 books at a time</li>
          <li>15-day loan period for each book</li>
          <li>Access to digital resources</li>
          <li>Free membership - no fees!</li>
        </ul>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={formGroupStyle}>
          <label style={labelStyle}>
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Enter your full name"
            required
          />
        </div>
        
        <div style={formGroupStyle}>
          <label style={labelStyle}>
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Enter your email address"
            required
          />
        </div>
        
        <div style={formGroupStyle}>
          <label style={labelStyle}>
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Enter your phone number"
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
          onMouseEnter={(e) => e.target.style.backgroundColor = '#059669'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#10b981'}
        >
          Register for Membership
        </button>
      </form>
      
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
          Already a member?{' '}
          <Link to="/login" style={linkStyle}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default MemberRegister;