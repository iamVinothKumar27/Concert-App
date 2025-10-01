import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchConcerts, deleteConcert } from './concertsSlice';

export default function ConcertsList({ onEdit }) {
  const dispatch = useDispatch();
  const concerts = useSelector(state => state.concerts.items);
  const status = useSelector(state => state.concerts.status);

  useEffect(() => {
    dispatch(fetchConcerts());
  }, [dispatch]);

  if (status === 'loading') return <p>Loading...</p>;

  return (
    <div className="card p-3 shadow-sm">
      <h4>Concerts</h4>
      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Name</th>
              <th>Date</th>
              <th>Venue</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {concerts.map(concert => (
              <tr key={concert._id}>
                <td>{concert.name}</td>
                <td>{concert.date}</td>
                <td>{concert.venue}</td>
                <td>${concert.price}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => onEdit(concert)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => dispatch(deleteConcert(concert._id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
