import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/client";

export const fetchInvoices = createAsyncThunk(
  "invoice/fetchInvoices",
  async ({ companyId, token }, { rejectWithValue }) => {
    try {
      const endDate = new Date();
      const startDate = new Date("2000-01-01T00:00:00.000Z");

      const body = {
        companyId,
        documentType: "OUTGOING",
        endDate: endDate.toISOString(),
        page: 0,
        size: 50,
        startDate: startDate.toISOString(),
        referenceDocument: "",
        type: null,
        status: null,
        paymentStatus: null,
        isDeleted: false,
      };

      const response = await api.post("/invoice/search", body, {
        headers: {
          "R-Auth": token,
        },
      });

      const data = response.data;
      const list = data?.invoices?.content ? data?.invoices?.content : [];

      return list;
    } catch (err) {
      const message = err?.response?.data?.error || "Invoice fetch failed";
      return rejectWithValue(message);
    }
  }
);

const invoiceSlice = createSlice({
  name: "invoice",
  initialState: {
    invoices: [],
    selectedInvoice: null,
    loading: false,
    error: null,
  },
  reducers: {
    setSelectedInvoice(state, action) {
      state.selectedInvoice = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvoices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.loading = false;
        state.invoices = action.payload;
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedInvoice } = invoiceSlice.actions;

export default invoiceSlice.reducer;
