import { configureStore } from "@reduxjs/toolkit";
import basketReducer from "./basketSlice";

const store = configureStore({
  reducer: {
    basket: basketReducer,
  },
});

export type AppDispatch = typeof store.dispatch;

export default store;
