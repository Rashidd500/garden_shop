import { configureStore } from '@reduxjs/toolkit';
import categoriesReducer from './slices/categoriesSlice';
import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice';

export const store = configureStore({
  reducer: { categories: categoriesReducer, products: productsReducer, cart: cartReducer },
});

store.subscribe(() => {
  try { localStorage.setItem('gardenia-cart', JSON.stringify(store.getState().cart.items)); }
  catch { /* Storage can be unavailable in private browsing; the cart still works in memory. */ }
});
