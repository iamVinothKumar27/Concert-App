import React from 'react';
import './ConcertDetails.css';

const ConcertDetails = () => {
  // Dummy concert data
  const concert = {
    name: 'Rocking Night',
    date: '2025-10-15',
    venue: 'Grand Arena',
    price: 1500,
    description: 'A night of electrifying rock music with top bands!'
  };

  return (
    <div className="concert-details">
      <h2>{concert.name}</h2>
      <p><strong>Date:</strong> {concert.date}</p>
      <p><strong>Venue:</strong> {concert.venue}</p>
      <p><strong>Price:</strong> ₹{concert.price}</p>
      <p>{concert.description}</p>
      <div className="concert-actions">
        <button className="edit-btn">Edit</button>
        <button className="delete-btn">Delete</button>
      </div>
    </div>
  );
};

export default ConcertDetails;
