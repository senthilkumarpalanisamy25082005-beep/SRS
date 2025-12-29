import React, { createContext, useContext, useState } from 'react';

const BookContext = createContext();

export const useBooks = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBooks must be used within a BookProvider');
  }
  return context;
};

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([
    { 
      id: 1, 
      title: 'The Great Gatsby', 
      author: 'F. Scott Fitzgerald', 
      availability: 'Available',
      borrower: null,
      borrowDate: null,
      returnDate: null
    },
    { 
      id: 2, 
      title: 'To Kill a Mockingbird', 
      author: 'Harper Lee', 
      availability: 'Checked Out',
      borrower: 'John Smith',
      borrowDate: new Date('2024-12-20'),
      returnDate: new Date('2025-01-04')
    },
    { 
      id: 3, 
      title: '1984', 
      author: 'George Orwell', 
      availability: 'Available',
      borrower: null,
      borrowDate: null,
      returnDate: null
    }
  ]);

  const [members, setMembers] = useState([
    {
      id: 1,
      memberId: 'LIB001',
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '123-456-7890',
      membershipDate: new Date('2024-01-15'),
      isActive: true
    },
    {
      id: 2,
      memberId: 'LIB002',
      name: 'Jane Doe',
      email: 'jane.doe@email.com',
      phone: '098-765-4321',
      membershipDate: new Date('2024-03-10'),
      isActive: true
    }
  ]);

  const [currentMember, setCurrentMember] = useState(null);

  const addBook = (book) => {
    const newBook = {
      id: Date.now(),
      ...book,
      availability: 'Available',
      borrower: null,
      borrowDate: null,
      returnDate: null
    };
    setBooks(prev => [...prev, newBook]);
  };

  const addMember = (memberData) => {
    const memberCount = members.length + 1;
    const memberId = `LIB${memberCount.toString().padStart(3, '0')}`;
    
    const newMember = {
      id: Date.now(),
      memberId: memberId,
      ...memberData,
      membershipDate: new Date(),
      isActive: true
    };
    setMembers(prev => [...prev, newMember]);
    return newMember;
  };

  const loginMember = (email) => {
    const member = members.find(m => m.email.toLowerCase() === email.toLowerCase() && m.isActive);
    if (member) {
      setCurrentMember(member);
      return member;
    }
    return null;
  };

  const logoutMember = () => {
    setCurrentMember(null);
  };

  const checkoutBook = (id, borrowerName) => {
    if (!currentMember) return false;
    
    const borrowDate = new Date();
    const returnDate = new Date();
    returnDate.setDate(borrowDate.getDate() + 15);

    setBooks(prev => prev.map(book => 
      book.id === id ? { 
        ...book, 
        availability: 'Checked Out',
        borrower: borrowerName || currentMember.name,
        borrowDate: borrowDate,
        returnDate: returnDate
      } : book
    ));
    return true;
  };

  const returnBook = (id) => {
    setBooks(prev => prev.map(book => 
      book.id === id ? { 
        ...book, 
        availability: 'Available',
        borrower: null,
        borrowDate: null,
        returnDate: null
      } : book
    ));
  };

  const getBookById = (id) => {
    return books.find(book => book.id === parseInt(id));
  };

  const getDaysUntilDue = (returnDate) => {
    if (!returnDate) return null;
    const today = new Date();
    const dueDate = new Date(returnDate);
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <BookContext.Provider value={{
      books,
      members,
      currentMember,
      addBook,
      addMember,
      loginMember,
      logoutMember,
      checkoutBook,
      returnBook,
      getBookById,
      getDaysUntilDue
    }}>
      {children}
    </BookContext.Provider>
  );
};