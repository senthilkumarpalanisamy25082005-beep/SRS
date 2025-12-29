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
  const [books, setBooks] = useState([]);

  const addBook = (book) => {
    const newBook = {
      id: Date.now(),
      ...book,
      availability: 'Available'
    };
    setBooks(prev => [...prev, newBook]);
  };

  const updateBookAvailability = (id, availability) => {
    setBooks(prev => prev.map(book => 
      book.id === id ? { ...book, availability } : book
    ));
  };

  const getBookById = (id) => {
    return books.find(book => book.id === parseInt(id));
  };

  return (
    <BookContext.Provider value={{
      books,
      addBook,
      updateBookAvailability,
      getBookById
    }}>
      {children}
    </BookContext.Provider>
  );
};