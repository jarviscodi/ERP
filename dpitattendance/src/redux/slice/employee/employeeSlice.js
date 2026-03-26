import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { notify } from "../../../utils/utils";
import { useDispatch, useSelector } from "react-redux";

export const addEmployee = createAsyncThunk(
  "employees/addEmployee",

  async (formData, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/worker/addWorker`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Make sure response structure is as expected
      if (response.data?.status && response.data.Worker) {
        return fulfillWithValue(response.data.Worker);
      } else {
        return rejectWithValue("Unexpected response format");
      }
    } catch (error) {
      console.error("Add employee failed:", error);
      return rejectWithValue(error.message);
    }
  }
);
export const deleteEmployee = createAsyncThunk(
  "worker/DeleteWorker",
  async ({ attendance_id }, { fulfillWithValue, rejectWithValue }) => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/worker/DeleteWorker`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          data: { attendance_id },
        }
      );

      return fulfillWithValue(attendance_id); // Return the success message
    } catch (error) {
      return rejectWithValue("Failed to delete manager");
    }
  }
);

// Fetch all employeess
export const fetchEmployee = createAsyncThunk(
  "employees",
  async (_, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/worker/getWorker`
      );
      console.log("response.data ===>", response.data);

      return fulfillWithValue(response.data.data);
    } catch (error) {
      console.error("Fetch failed:", error);
      return rejectWithValue(error.message);
    }
  }
);

// export const fetchEmployee = createAsyncThunk("employees",async (data, { fulfillWithValue, rejectWithValue }) => {
//     try {
//       const response = await axios.get("http://localhost:5000/worker/getWorker");
//       const data = response.data;
//       return fulfillWithValue(Array.isArray(data) ? data : data.data);
//     } catch (error) {
//       return rejectWithValue("Failed to fetch employeess");
//     }
//   }
// );
// export const deleteEmployee = createAsyncThunk(
//   "employees/deleteEmployee",
//   async ({ email }, { fulfillWithValue, rejectWithValue }) => {
//     try {
//       await axios.delete("http://localhost:5000/employees/deleteEmployee", {
//         headers: {
//           "Content-Type": "application/json",
//         },
//         data: { email }, // 👈 this must match your backend expectation
//       });
//       return fulfillWithValue(email); // or return the id if needed
//     } catch (error) {
//       return rejectWithValue("Failed to delete employees");
//     }
//   }
// );

//  Slice definition
const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    employees: [],
    loading: false,
    error: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(addEmployee.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(addEmployee.fulfilled, (state, { payload }) => {
      state.employees.push(payload); // Add newly created employee
      state.loading = false;
      state.error = "";
      state.success = true;
    });
    builder.addCase(addEmployee.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
    });
    // Fetch employeess
    builder.addCase(fetchEmployee.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(fetchEmployee.fulfilled, (state, { payload }) => {
      state.employees = payload;
      state.loading = false;
      state.error = "";
      state.success = true;
    });
    builder.addCase(fetchEmployee.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
    });

    // Delete employees
    builder.addCase(deleteEmployee.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
    });
    builder.addCase(deleteEmployee.fulfilled, (state, { payload }) => {
      state.employees = state.employees.filter((emp) => emp.id !== payload);
      state.loading = false;
      state.error = "";
      state.success = true;
      notify(payload.data, "Success");
    });
    builder.addCase(deleteEmployee.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
      state.success = false;
      notify(payload.data, "error");
    });
  },
});
export default employeeSlice.reducer;
