import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { notify } from "../../../utils/utils";

// Fetch all managers
export const fetchManagers = createAsyncThunk(
  "manager",
  async (data, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/manager/getManagers`
      );
      const data = response.data;
      //console.log(typeof data, Array.isArray(data),"datadatadata");

      return fulfillWithValue(data.data);
    } catch (error) {
      return rejectWithValue("Failed to fetch managers");
    }
  }
);


export const addManager = createAsyncThunk(
  "manager/addManager",
  async (formData, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/manager/addManager`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return fulfillWithValue(response.data.manager); // assuming backend returns { manager }
    } catch (error) {
      return rejectWithValue("Failed to edit manager");
    }
  }
);

export const deleteManager = createAsyncThunk(
  "manager/deleteManager",
  async ({ email }, { fulfillWithValue, rejectWithValue }) => {
    try {
      await axios.delete(`${process.env.REACT_APP_BASE_URL}/manager/deleteManager`, {
        headers: {
          "Content-Type": "application/json",
        },
        data: { email }, // 👈 this must match your backend expectation
      });
      return fulfillWithValue(email); // or return the id if needed
    } catch (error) {
      return rejectWithValue("Failed to delete manager");
    }
  }
);
export const editManager = createAsyncThunk(
  "manager/editManager",
  async (formData, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.post(
       `${process.env.REACT_APP_BASE_URL}/manager/editmanager`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return fulfillWithValue(response.data.manager); // assuming backend returns { manager }
    } catch (error) {
      return rejectWithValue("Failed to edit manager");
    }
  }
);

const managerSlice = createSlice({
  name: "manager",
  initialState: {
    managers: [],
    loading: false,
    error: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Fetch managers
    builder.addCase(fetchManagers.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(fetchManagers.fulfilled, (state, { payload }) => {
      state.managers = payload;
      state.loading = false;
      state.error = "";
      state.success = true;
    });
    builder.addCase(fetchManagers.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
    });
//add Manager
    builder.addCase(addManager.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(addManager.fulfilled, (state, { payload }) => {
      state.managers = state.managers.filter((emp) => emp.id !== payload);
      state.loading = false;
      state.error = "";
      state.success = true;
      notify(payload.data,"success")
    });
    builder.addCase(addManager.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
    });
    // Delete manager
    builder.addCase(deleteManager.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(deleteManager.fulfilled, (state, { payload }) => {
      state.managers = state.managers.filter((emp) => emp.id !== payload);
      state.loading = false;
      state.error = "";
      state.success = true;
    });
    builder.addCase(deleteManager.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
    });
    builder.addCase(editManager.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(editManager.fulfilled, (state, { payload }) => {
      const index = state.managers.findIndex((m) => m.id === payload.id);
      if (index !== -1) {
        state.managers[index] = payload;
      }
      state.loading = false;
      state.success = true;
      state.error = "";
    });
    builder.addCase(editManager.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
    });
  },
});

export default managerSlice.reducer;
