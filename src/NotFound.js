import React from 'react';

export default function NotFound() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-3">404</h1>
      <p className="lead">Oops! The page you are looking for does not exist.</p>
      <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" alt="Not Found" className="img-fluid rounded shadow my-4" style={{maxHeight: '300px'}} />
      <p>
        <a href="/" className="btn btn-primary">Go Home</a>
      </p>
    </div>
  );
}
