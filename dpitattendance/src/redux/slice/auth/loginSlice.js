import {createAsyncThunk,createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {notify} from "../../../utils/utils";

//import { notify } from "../../../../backend/src/routes";


export const loginAction = createAsyncThunk(
  "login",
  async (data, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/user/login`,
        data,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache,no-store"
          }
        }
      );

      const processData = response.data;
      if (response.status === 200) {
        return fulfillWithValue(processData);
      } else {
        return rejectWithValue({ message: "Login failed" });
      }
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || { message: "Login failed" }
      );
    }
  }
);

const loginSlice = createSlice({
  name: "login",
  initialState: {
    user: {},
    loading: false,
    error: "",
    message: "",
    success: false
  },
  reducers: {
    logout: (state) => {
      state.user = { email: "", name: "", role: "" };
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAction.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.success = false;
      })
      .addCase(loginAction.fulfilled, (state, { payload }) => {
        state.user = payload;
        state.loading = false;
        state.error = false;
        state.success = true;
        notify(payload.message, "success");
      })
      .addCase(loginAction.rejected, (state, { payload }) => {
        state.user = payload;
        state.loading = false;
        state.error = true;
        state.success = false;
        notify(payload.message, "error")
      });
  }
});

export const { logout } = loginSlice.actions;
export default loginSlice.reducer;