
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ConcertsList from './features/concerts/ConcertsList';
import ConcertForm from './features/concerts/ConcertForm';
import ConcertDetails from './features/concerts/ConcertDetails';
import About from './About';
import NotFound from './NotFound';
import './App.css';

function Home() {
  return (
    <div className="text-center mt-5">
      <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80" alt="Concert Hero" className="img-fluid rounded shadow mb-4" style={{maxHeight: '350px'}} />
      <h1 className="display-4">Welcome to Concert Booking App</h1>
      <p className="lead">Book, edit, and manage your favorite concerts easily!</p>
    </div>
  );
}

function Concerts() {
  const [editing, setEditing] = useState(null);
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-5">
          <ConcertForm editingConcert={editing} onDone={() => setEditing(null)} />
        </div>
        <div className="col-md-7">
          <ConcertsList onEdit={setEditing} />
          <div className="mt-4">
            <Link to="/concerts/dummy-details" className="btn btn-info">View Concert Details</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div>
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <Link className="navbar-brand" to="/">Concert Booking</Link>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/concerts">Concerts</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">About</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/concerts" element={<Concerts />} />
          <Route path="/concerts/dummy-details" element={<ConcertDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
