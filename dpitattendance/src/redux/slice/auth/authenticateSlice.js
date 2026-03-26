
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const authenticate_userAction = createAsyncThunk(
  "authenticate_user",
  async (token, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/user/authenticate_user`,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache, no-store",
           "Authorization": token ? `Bearer ${token}` : "",

          },
        }
      );

      if (response.status === 200) {
        console.log("Cookie response:", response.data);
        return fulfillWithValue(response.data); // Use full response data
      }
    } catch (error) {
  console.error("Error in getCookieAction:", error?.response?.status);

  if (error?.response?.status === 401) {
    localStorage.clear();
    window.location.href = ("/");
  }

  return rejectWithValue(error?.response?.data || error.message);
}

  }
);




const authenticateSlice = createSlice({
  name: "authenticate_user",
  initialState: {
    authenticate_user: {},
    loading: false,
    error: "",
    message: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(authenticate_userAction.pending, (state) => {
        state.loading = true;
        state.error = "";
        state.success = false;
      })
      .addCase(authenticate_userAction.fulfilled, (state, { payload }) => {
        state.authenticate_user = payload 
        state.loading = false;
        state.success = true;
        state.error = "";
      })
      .addCase(authenticate_userAction.rejected, (state, { payload }) => {
        state.loading = false;
        state.message = payload;
        state.error = payload || "Something went wrong";
        state.success = false;
      });
  },
});

export default authenticateSlice.reducer;