import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../utils/api';

export const fetchCategories = createAsyncThunk('categories/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const result = await api.getCategories();
    if (!Array.isArray(result)) throw new Error('The server returned an invalid category list.');
    return result;
  } catch (error) { return rejectWithValue(error.message); }
});

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload; })
      .addCase(fetchCategories.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload || 'Unable to load categories.'; });
  },
});
export default categoriesSlice.reducer;
