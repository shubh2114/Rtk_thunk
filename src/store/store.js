import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import productSlice from "./slices/productsSlice";
import { apiMiddleware } from "./middleware/apiMiddleware";

const store = configureStore({
  reducer: {
    products: productSlice,
    cartItems: cartReducer,
  },
  // middleWare is added to handle async actions, such as fetching data from an API. here we use the middleware key to add the apiMiddleware to the store configuration.
  middleware: (getDefaultMiddleware) => [
    ...getDefaultMiddleware(),
    apiMiddleware,
  ],
});
export default store;
