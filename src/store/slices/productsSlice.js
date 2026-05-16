import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProductsData = createAsyncThunk(
  "product/fetchProducts",
  async () => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products`);
      return response.json();
    } catch (error) {
      throw error;
    }
  },
);
const slice = createSlice({
  name: "products",
  initialState: {
    products: [],
    loading: false,
    error: "",
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProductsData.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchProductsData.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
    });
    builder.addCase(fetchProductsData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
  },
});

export const getAllProducts = (state) => state.products.products;
export const getProductLoadingState = (state) => state.products.loading;
export const getProductError = (state) => state.products.error;
export default slice.reducer;
