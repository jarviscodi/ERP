import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk to fetch cookie data
export const attendanceAction = createAsyncThunk(
  "attendanceData",
  async ({monthId,year}, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/demoattendance/get-data-attend?monthId=${monthId}&year=${year}`,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache, no-store",
          },
        }
      );

      if (response.status === 200) {
        // console.log("Cookie response:", response.data);
        return fulfillWithValue(response.data); // Use full response data
      }
    } catch (error) {
    //   console.error("Error in attendanceAction:", error);
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

// Slice to manage cookie state
const attendancesDataSlice = createSlice({
  name: "attendanceData",
  initialState: {
    attendanceData: {},
    loading: false,
    error: "",
    message: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(attendanceAction.pending, (state) => {
        state.loading = true;
        state.error = "";
        state.success = false;
      })
      .addCase(attendanceAction.fulfilled, (state, { payload }) => {
        state.attendanceData = payload.data 
        state.loading = false;
        state.success = true;
        state.error = "";
      })
      .addCase(attendanceAction.rejected, (state, { payload }) => {
        state.loading = false;
        state.message = payload;
        state.error = payload || "Something went wrong";
        state.success = false;
      });
  },
});

export default attendancesDataSlice.reducer;