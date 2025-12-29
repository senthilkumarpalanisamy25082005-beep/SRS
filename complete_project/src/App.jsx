import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookProvider } from './context/BookContext';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import BookDetails from './components/BookDetails';
import CheckoutBook from './components/CheckoutBook';
import ReturnBook from './components/ReturnBook';
import UpdateAvailability from './components/UpdateAvailability';
import MemberLogin from './components/MemberLogin';
import MemberRegister from './components/MemberRegister';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <BookProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<MemberLogin />} />
              <Route path="/register" element={<MemberRegister />} />
              <Route path="/books" element={
                <ProtectedRoute>
                  <BookList />
                </ProtectedRoute>
              } />
              <Route path="/add-book" element={
                <ProtectedRoute>
                  <AddBook />
                </ProtectedRoute>
              } />
              <Route path="/book/:id" element={
                <ProtectedRoute>
                  <BookDetails />
                </ProtectedRoute>
              } />
              <Route path="/checkout/:id" element={
                <ProtectedRoute>
                  <CheckoutBook />
                </ProtectedRoute>
              } />
              <Route path="/return/:id" element={
                <ProtectedRoute>
                  <ReturnBook />
                </ProtectedRoute>
              } />
              <Route path="/update-availability/:id" element={
                <ProtectedRoute>
                  <UpdateAvailability />
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </div>
      </Router>
    </BookProvider>
  );
}

export default App;