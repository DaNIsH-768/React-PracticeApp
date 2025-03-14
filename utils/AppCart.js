import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const appCart = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default appCart;
