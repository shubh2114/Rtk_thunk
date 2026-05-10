import { createSlice } from "@reduxjs/toolkit";
const slice = createSlice({
  name: "cart",
  initialState: {
    loading: false,
    error: "",
    list: [],
  },
  reducers: {
    fetchCartItems(state) {
      state.loading = true;
    },
    fetchCartItemsError(state, action) {
      state.loading = false;
      state.error = action.payload || "Something went wrong!";
    },
    loadCartItems(state, action) {
      state.loading = false;
      state.list = action.payload.products;
    },

    addCartItem(state, action) {
      const isExistingIndex = state.list.findIndex(
        (st) => st.productId === action.payload.productId,
      );
      if (isExistingIndex === -1) {
        state.list.push({ ...action.payload, quantity: 1 });
      } else {
        state.list[isExistingIndex].quantity += 1;
      }
    },
    removeCartItems(state, action) {
      const isExistingIndex = state.list.findIndex(
        (st) => st.productId === action.payload.productId,
      );
      state.list.splice(isExistingIndex, 1);
    },
    increaseCartItemQuantity(state, action) {
      const isExistingIndex = state.list.findIndex(
        (st) => st.productId === action.payload.productId,
      );
      state.list[isExistingIndex].quantity += 1;
    },
    decreaseCartItemQuantity(state, action) {
      const isExistingIndex = state.list.findIndex(
        (st) => st.productId === action.payload.productId,
      );
      if (state.list[isExistingIndex].quantity > 1) {
        state.list[isExistingIndex].quantity -= 1;
      } else {
        state.list.splice(isExistingIndex, 1);
      }
    },
  },
});

export const {
  fetchCartItems,
  fetchCartItemsError,
  loadCartItems,
  addCartItem,
  removeCartItems,
  increaseCartItemQuantity,
  decreaseCartItemQuantity,
} = slice.actions;

export default slice.reducer;

// [{ productId: 111 }];
// first i need to check if the id is there or not . if not add ti . it there increase the qunatity
