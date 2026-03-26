// redux/slices/miscAttendanceSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const submitMiscAttendance = createAsyncThunk(
  "miscAttendance/submit",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/leave/addAttendance`, formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const miscAttendanceSlice = createSlice({
  name: "miscAttendance",
  initialState: {
    loading: false,
    success: false,
    error: null,
  },
  reducers: {
    resetMiscAttendanceStatus: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitMiscAttendance.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(submitMiscAttendance.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
      .addCase(submitMiscAttendance.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { resetMiscAttendanceStatus } = miscAttendanceSlice.actions;
export default miscAttendanceSlice.reducer;
