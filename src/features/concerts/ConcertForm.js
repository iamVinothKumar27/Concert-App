import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addConcert, updateConcert } from './concertsSlice';

export default function ConcertForm({ editingConcert, onDone }) {
  const [form, setForm] = useState({ name: '', date: '', venue: '', price: '' });
  const dispatch = useDispatch();

  useEffect(() => {
    if (editingConcert) setForm(editingConcert);
    else setForm({ name: '', date: '', venue: '', price: '' });
  }, [editingConcert]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editingConcert && editingConcert._id) {
      dispatch(updateConcert({ id: editingConcert._id, concert: form }));
    } else {
      dispatch(addConcert(form));
    }
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 shadow-sm">
      <h4>{editingConcert ? 'Edit Concert' : 'Add Concert'}</h4>
      <div className="mb-2">
        <input name="name" className="form-control mb-2" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="date" className="form-control mb-2" placeholder="Date" value={form.date} onChange={handleChange} required />
        <input name="venue" className="form-control mb-2" placeholder="Venue" value={form.venue} onChange={handleChange} required />
        <input name="price" className="form-control mb-2" placeholder="Price" type="number" value={form.price} onChange={handleChange} required />
      </div>
      <div>
        <button type="submit" className="btn btn-primary me-2">{editingConcert ? 'Update' : 'Add'} Concert</button>
        {editingConcert && <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>}
      </div>
    </form>
  );
}
