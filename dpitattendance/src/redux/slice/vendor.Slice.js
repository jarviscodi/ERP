import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchVendor = createAsyncThunk("vendor",async (data, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/vendor/getVendor`);
      const data = response.data;
      return fulfillWithValue(Array.isArray(data) ? data : data.data);
    } catch (error) {
      return rejectWithValue("Failed to fetch vendor");
    }
  }
);
export const editManager = createAsyncThunk(
  "vendor/editVendor",
  async (formData, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/vendor/editVendor`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return fulfillWithValue(response.data.vendor); // assuming backend returns { manager }
    } catch (error) {
      return rejectWithValue("Failed to edit Vendor");
    }
  }
);




