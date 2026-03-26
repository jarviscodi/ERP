// getMprDataSlice

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch all managers
export const getMprDataAction = createAsyncThunk(
  "getMprData",
  async ({ projectId, monthId }, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/mpr/getMpr?projectId=${projectId}&monthId=${monthId}`
      );
      const data = response.data;
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue("Failed to fetch managers");
    }
  }
);

const getMprDataSlice = createSlice({
  name: "getMprData",
  initialState: {
    getMprData: [],
    loading: false,
    error: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Fetch managers
    builder.addCase(getMprDataAction.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(getMprDataAction.fulfilled, (state, { payload }) => {
      //console.log(payload,"payload");
      
      state.getMprData = payload;
      state.loading = false;
      state.success = true;
    });
    builder.addCase(getMprDataAction.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
    });
  },
});

export default getMprDataSlice.reducer;
