import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk to fetch cookie data
export const getCookieAction = createAsyncThunk(
  "getCookieData",
  async (_, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/user/getcookieData`,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache, no-store",
          },
        }
      );

      if (response.status === 200) {
        console.log("Cookie response:", response.data);
        return fulfillWithValue(response.data); // Use full response data
      }
    } catch (error) {
      console.error("Error in getCookieAction:", error);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

// Slice to manage cookie state
const getCookiesDataSlice = createSlice({
  name: "getCookieData",
  initialState: {
    getCookieData: {},
    loading: false,
    error: "",
    message: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCookieAction.pending, (state) => {
        state.loading = true;
        state.error = "";
        state.success = false;
      })
      .addCase(getCookieAction.fulfilled, (state, { payload }) => {
        state.getCookieData = payload.Data || payload; // Use `.Data` if structure has it
        state.loading = false;
        state.success = true;
        state.error = "";
      })
      .addCase(getCookieAction.rejected, (state, { payload }) => {
        state.loading = false;
        state.message = payload;
        state.error = payload || "Something went wrong";
        state.success = false;
      });
  },
});

export default getCookiesDataSlice.reducer;
