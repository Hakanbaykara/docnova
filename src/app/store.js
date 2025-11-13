import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice/authSlice";
import invoiceReducer from "../features/invoiceSlice/invoiceSlice";

const loadAuthFromStorage = () => {
  try {
    const saved = localStorage.getItem("docnova_auth");
    if (!saved) return null;
    return JSON.parse(saved);
  } catch {
    return null;
  }
};

const preloadedAuthUser = loadAuthFromStorage();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    invoice: invoiceReducer,
  },
  preloadedState: {
    auth: {
      user: preloadedAuthUser,
    },
    invoice: {
      invoices: [],
      selectedInvoice: null,
    },
  },
});

store.subscribe(() => {
  const state = store.getState();
  try {
    localStorage.setItem("docnova_auth", JSON.stringify(state.auth.user));
  } catch {
    // null
  }
});
