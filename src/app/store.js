import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import concertsReducer from '../features/concerts/concertsSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    concerts: concertsReducer,
  },
});
