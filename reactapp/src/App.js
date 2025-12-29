import React from 'react';
import { Route, Switch } from 'react-router-dom';
import Navbar from './components/Navbar';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import BookDetails from './components/BookDetails';
import UpdateAvailability from './components/UpdateAvailability';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Switch>
        <Route exact path="/" component={BookList} />
        <Route path="/add" component={AddBook} />
        <Route exact path="/book/:id" component={BookDetails} />
        <Route path="/update/:id" component={UpdateAvailability} />
      </Switch>
    </div>
  );
}

export default App;