import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./Reducers/UsersSlice";
import cartReducer from "./Reducers/CartSlice";
import popularReducer from "./Reducers/PopularSlice";

export const store = configureStore({
  reducer: {
    users: userReducer,
    cartItems: cartReducer,     
    popularItems: popularReducer,
  },
});
