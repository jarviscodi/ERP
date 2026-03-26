import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Add Holiday
export const addHoliday = createAsyncThunk(
  "holiday/add",
  async ({holidayData,token}, { fulfillWithValue, rejectWithValue, dispatch }) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/holiday/addHoliday`,
        holidayData,
        {
          headers: {
            "x-access-token":token||""
          }
        }
      );
      await dispatch(fetchHolidays()); // refresh list after adding
      return fulfillWithValue(response.data.holidays);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add holiday"
      );
    }
  }
);

// Fetch All Holidays
export const fetchHolidays = createAsyncThunk(
  "holiday/fetch",
  async (_, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/holiday/getHoliday`);
      return fulfillWithValue(response.data.holidays);
    } catch (error) {
      return rejectWithValue("Failed to fetch holidays");
    }
  }
);

// Delete Holiday
export const deleteHoliday = createAsyncThunk(
  "holiday/delete",
  async ({ HolidayName }, { fulfillWithValue, rejectWithValue }) => {
    try {
      await axios.delete(`${process.env.REACT_APP_BASE_URL}/holiday/deleteHoliday`, {
        headers: {
          "Content-Type": "application/json",
        },
        data: { HolidayName },
      });
      return fulfillWithValue(HolidayName);
    } catch (error) {
      return rejectWithValue("Failed to delete holiday");
    }
  }
);

const holidaySlice = createSlice({
  name: "holiday",
  initialState: {
    holidays: [],
    loading: false,
    error: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Fetch Holidays
    builder
      .addCase(fetchHolidays.pending, (state) => {
        state.loading = true;
        state.error = "";
        state.success = false;
      })
      .addCase(fetchHolidays.fulfilled, (state, { payload }) => {
        state.holidays = payload;
        state.loading = false;
        state.success = true;
      })
      .addCase(fetchHolidays.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
        state.success = false;
      });

    // Add Holiday
    builder
      .addCase(addHoliday.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(addHoliday.fulfilled, (state) => {
        state.loading = false;
        state.error = "";
      })
      .addCase(addHoliday.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });

    // Delete Holiday
    builder
      .addCase(deleteHoliday.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(deleteHoliday.fulfilled, (state, { payload }) => {
        state.holidays = state.holidays.filter(h => h.HolidayName !== payload);
        state.loading = false;
        state.error = "";
        state.success = true;
      })
      .addCase(deleteHoliday.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
        state.success = false;
      });
  }
});

export default holidaySlice.reducer;
