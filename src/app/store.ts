// src/app/store.ts

import { configureStore } from "@reduxjs/toolkit";
import alertReducer from "@/app/features/alert/alertSlice";

export const store = configureStore({
  reducer: {
    alert: alertReducer,
  },
  // middleware: (gDM) => gDM(), // default is fine
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
