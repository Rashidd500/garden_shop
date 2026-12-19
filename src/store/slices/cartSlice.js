import { createSlice } from '@reduxjs/toolkit';

function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem('gardenia-cart') || '[]');
    return Array.isArray(value) ? value.filter((item) => item?.id && Number(item.quantity) > 0) : [];
  } catch { return []; }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: readCart() },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      if (!product?.id) return;
      const existing = state.items.find((item) => String(item.id) === String(product.id));
      if (existing) existing.quantity += 1;
      else state.items.push({ ...product, quantity: 1 });
    },
    removeFromCart(state, action) { state.items = state.items.filter((item) => String(item.id) !== String(action.payload)); },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((product) => String(product.id) === String(id));
      if (!item) return;
      item.quantity = Math.max(1, Math.min(99, Number(quantity) || 1));
    },
    clearCart(state) { state.items = []; },
  },
});
export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
