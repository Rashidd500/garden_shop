import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api, normalizeCategoryProducts, normalizeProductResponse } from '../../utils/api';

export const fetchProducts = createAsyncThunk('products/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const result = await api.getProducts();
    if (!Array.isArray(result)) throw new Error('The server returned an invalid product list.');
    return result;
  } catch (error) { return rejectWithValue(error.message); }
});

export const fetchProductById = createAsyncThunk('products/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const result = normalizeProductResponse(await api.getProduct(id));
    if (!result) throw new Error('Product not found.');
    return result;
  } catch (error) { return rejectWithValue(error.message); }
});

export const fetchCategoryProducts = createAsyncThunk('products/fetchCategory', async (id, { rejectWithValue }) => {
  try { return { id: String(id), ...normalizeCategoryProducts(await api.getCategoryProducts(id)) }; }
  catch (error) { return rejectWithValue(error.message); }
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null, current: null, currentStatus: 'idle', currentError: null, categoryItems: [], category: null, categoryStatus: 'idle', categoryError: null, activeCategoryId: null },
  reducers: { clearCurrentProduct(state) { state.current = null; state.currentStatus = 'idle'; state.currentError = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload; })
      .addCase(fetchProducts.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload || 'Unable to load products.'; })
      .addCase(fetchProductById.pending, (state) => { state.currentStatus = 'loading'; state.current = null; state.currentError = null; })
      .addCase(fetchProductById.fulfilled, (state, action) => { state.currentStatus = 'succeeded'; state.current = action.payload; })
      .addCase(fetchProductById.rejected, (state, action) => { state.currentStatus = 'failed'; state.currentError = action.payload || 'Unable to load product.'; })
      .addCase(fetchCategoryProducts.pending, (state, action) => { state.categoryStatus = 'loading'; state.categoryError = null; state.activeCategoryId = String(action.meta.arg); })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => { state.categoryStatus = 'succeeded'; state.categoryItems = action.payload.products; state.category = action.payload.category; })
      .addCase(fetchCategoryProducts.rejected, (state, action) => { state.categoryStatus = 'failed'; state.categoryError = action.payload || 'Unable to load category.'; state.categoryItems = []; });
  },
});
export const { clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
