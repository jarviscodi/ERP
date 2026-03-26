import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const deleteLineItem = createAsyncThunk(
  "LineItems/deleteLineItems",
  async ({ workOrderNumber }, { fulfillWithValue, rejectWithValue }) => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/LineItems/deleteLineItems/${workOrderNumber}`,
        {
          headers: { "Content-Type": "application/json" }
        }
      );
      return fulfillWithValue(workOrderNumber);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const LineItemSlice = createSlice({
  name: "LineItems",
  initialState: {
    LineItems: [],
    loading: false,
    error: "",
    success: false
  },
  reducers: {},
  extraReducers: (builder) => {
    // delete
    builder.addCase(deleteLineItem.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(deleteLineItem.fulfilled, (state, { payload }) => {
      state.LineItems = state.LineItems.filter(
        (item) => item.WorkOrderNumber !== payload
      );
      state.loading = false;
      state.success = true;
    });
    builder.addCase(deleteLineItem.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
    });
  }
});

export default LineItemSlice.reducer;
