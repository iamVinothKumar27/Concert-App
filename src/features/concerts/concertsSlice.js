import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/concerts';

export const fetchConcerts = createAsyncThunk('concerts/fetchConcerts', async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const addConcert = createAsyncThunk('concerts/addConcert', async (concert) => {
  const response = await axios.post(API_URL, concert);
  return response.data;
});

export const updateConcert = createAsyncThunk('concerts/updateConcert', async ({ id, concert }) => {
  const response = await axios.put(`${API_URL}/${id}`, concert);
  return response.data;
});

export const deleteConcert = createAsyncThunk('concerts/deleteConcert', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const concertsSlice = createSlice({
  name: 'concerts',
  initialState: {
    items: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConcerts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchConcerts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchConcerts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addConcert.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateConcert.fulfilled, (state, action) => {
        const idx = state.items.findIndex(c => c._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteConcert.fulfilled, (state, action) => {
        state.items = state.items.filter(c => c._id !== action.payload);
      });
  }
});

export default concertsSlice.reducer;
