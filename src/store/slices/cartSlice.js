import {
  createAsyncThunk,
  createSelector,
  createSlice,
} from "@reduxjs/toolkit";

export const fetchCartItemsData = createAsyncThunk(
  "cart/fetchCartItemsData",
  async (_, thunkAPI) => {
    const response = await fetch("https://fakestoreapi.com/carts/5");
    const data = await response.json();
    const cartItems = data.products;
    
    // Access full state to get products
    const state = thunkAPI.getState();
    const products = state.products.products;
    
    // Enrich cart items with product details
    const enrichedCartItems = cartItems.map(({ productId, quantity }) => {
      const product = products.find((p) => p.id === productId);
      return {
        productId,
        quantity,
        title: product?.title || "",
        price: product?.price || 0,
        rating: product?.rating || {},
        image: product?.image || "",
      };
    });
    
    return enrichedCartItems;
  },
);

const slice = createSlice({
  name: "cart",
  initialState: {
    loading: false,
    error: "",
    list: [],
  },
  reducers: {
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
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartItemsData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartItemsData.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;  // Already enriched with title, rating, etc.
      })
      .addCase(fetchCartItemsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const getCartItems = ({ products, cartItems }) => {
  console.log(cartItems, products, 8);
  return cartItems.list
    .map(({ productId, quantity }) => {
      const cartProduct = products.products.find(
        (product) => product.id === productId,
      );
      return { ...cartProduct, quantity };
    })
    .filter(({ title }) => title);
};

// createSelector is used to create a memoized selector that computes derived data from the state. It takes the getCartItems selector as an input and returns the cart items list. The memoization ensures that the selector only recomputes when the input state changes, improving performance by avoiding unnecessary recalculations.
export const getAllCartItems = createSelector(
  getCartItems,
  (cartItems) => cartItems,
);

export const getCartLoadingState = (state) => state.cartItems.loading;
export const getCartError = (state) => state.cartItems.error;

export const {
  addCartItem,
  removeCartItems,
  increaseCartItemQuantity,
  decreaseCartItemQuantity,
} = slice.actions;

export default slice.reducer;
