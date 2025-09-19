// src/app/features/alert/alertSlice.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type AlertType = "success" | "error" | "info" | "warning" | "null";

export interface AlertState {
  isOpen: boolean;
  type: AlertType;
  message: string | null;
}

const initialState: AlertState = {
  isOpen: false,
  type: "null",
  message: null,
};

const alertSlice = createSlice({
  name: "alert",
  initialState,
  reducers: {
    showAlert(
      state,
      action: PayloadAction<{ type?: AlertType; message: string }>,
    ) {
      state.isOpen = true;
      state.type = action.payload.type ?? "info";
      state.message = action.payload.message;
    },
    hideAlert(state) {
      state.isOpen = false;
      state.message = null;
      state.type = "null";
    },
    // Optional: set without opening
    setAlert(
      state,
      action: PayloadAction<{ type: AlertType; message: string | null }>,
    ) {
      state.type = action.payload.type;
      state.message = action.payload.message;
    },
  },
});

export const { showAlert, hideAlert, setAlert } = alertSlice.actions;

// Selectors (official: start with "select*")
export const selectAlertIsOpen = (s: { alert: AlertState }) => s.alert.isOpen;
export const selectAlertType = (s: { alert: AlertState }) => s.alert.type;
export const selectAlertMessage = (s: { alert: AlertState }) => s.alert.message;

export default alertSlice.reducer;
