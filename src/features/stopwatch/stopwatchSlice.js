import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  seconds: 0,
  running: false,
};

const stopwatchSlice = createSlice({
  name: "stopwatch",
  initialState,
  reducers: {
    start: (state) => {
      state.running = true;
    },
    stop: (state) => {
      state.running = false;
    },
    reset: (state) => {
      state.running = false;
      state.seconds = 0;
    },
    tick: (state) => {
      if (state.running) {
        state.seconds += 1;
      }
    },
  },
});

export const { start, stop, reset, tick } = stopwatchSlice.actions;
export default stopwatchSlice.reducer;