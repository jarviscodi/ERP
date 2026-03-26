import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Add workorder
export const addworkorder = createAsyncThunk(
  "workorder/addworkorder",
  async ({ workorderData, token }, { fulfillWithValue, rejectWithValue, dispatch }) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/workorder/addworkorder`,
        workorderData,
        {
          headers: {
            "x-access-token": token || ""
          }
        }
      );
      // await dispatch(fetchworkorders()); // Refresh list
      return fulfillWithValue(response.data.message || "Work order added");
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to add workorder");
    }
  }
);

// Fetch All workorders
export const fetchworkorders = createAsyncThunk(
  "workorder/fetch",
  async (_, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/workorder/getallworkorder`);
      // console.log(response);
      
      return fulfillWithValue(response.data);
    } catch (error) {
      return rejectWithValue("Failed to fetch workorders");
    }
  }
);

export const fetchDateByworkNum = createAsyncThunk(
  "workorder/fetchDate",
  async (id, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/workorder/getDateByWorkNum/${id}`);
      // console.log(response);
      
      return fulfillWithValue(response.data);
    } catch (error) {
      return rejectWithValue("Failed to fetch workorders");
    }
  }
);


const workorderSlice = createSlice({
  name: "workorders",
  initialState: {
    workorders: [],
    getDateByworkNum:{},
    loading: false,
    error: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Fetch workorders
    builder
      .addCase(fetchworkorders.pending, (state) => {
        state.loading = true;
        state.error = "";
        state.success = false;
      })
      .addCase(fetchworkorders.fulfilled, (state, { payload }) => {
        // console.log(payload,"vvv");
        
        state.workorders = payload.data;
        state.loading = false;
        state.success = true;
      })
      .addCase(fetchworkorders.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
        state.success = false;
      });

    // Add workorder
    builder
      .addCase(addworkorder.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(addworkorder.fulfilled, (state) => {
        state.loading = false;
       
        state.error = "";
      })
      .addCase(addworkorder.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });

       // get date workorder
    builder
      .addCase(fetchDateByworkNum.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchDateByworkNum.fulfilled, (state,{payload}) => {
        state.loading = false;
        state.error = "";
         state.getDateByworkNum=payload.data
      })
      .addCase(fetchDateByworkNum.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });

  },
});

export default workorderSlice.reducer;
