import { createSlice } from "@reduxjs/toolkit";
const slice = createSlice({
  name: "products",
  initialState: {
    products: [],
    loading: false,
    error: "",
  },
  reducers: {
    fetchProducts(state) {
      state.loading = true;
    },
    fetchProductsError(state, action) {
      state.loading = false;
      state.error = "Error fetching products";
    },
    updateAllProducts(state, action) {
      state.loading = false;
      state.products = action.payload;
      state.error = "";
    },
  },
});

export const { fetchProducts, updateAllProducts, fetchProductsError } =
  slice.actions;
export default slice.reducer;
