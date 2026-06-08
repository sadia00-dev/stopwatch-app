// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import stopwatchReducer from "../features/stopwatch/stopwatchSlice";

export const store = configureStore({
  reducer: {
    stopwatch: stopwatchReducer,
  },
});