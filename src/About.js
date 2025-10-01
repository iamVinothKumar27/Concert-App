import React from 'react';

export default function About() {
  return (
    <div className="container mt-5 text-center">
      <h2>About Us</h2>
      <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80" alt="Concert Crowd" className="img-fluid rounded shadow my-4" style={{maxHeight: '350px'}} />
      <p className="lead">We are passionate about bringing you the best live music experiences. Book your favorite concerts and enjoy unforgettable nights!</p>
    </div>
  );
}
