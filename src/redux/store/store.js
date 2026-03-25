import { configureStore } from "@reduxjs/toolkit";
import { counterReduse } from "../features/reducer";

export const store = configureStore({
  reducer: {
    counter: counterReduse,
  },
});
