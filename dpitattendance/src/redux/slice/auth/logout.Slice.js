import {
  createAsyncThunk,
  createSlice,
  isRejectedWithValue,
} from "@reduxjs/toolkit";
import { notify, removeUserSession } from "../../../utils/utils";
import axios from "axios";

export const logoutAction = createAsyncThunk(
  "logout",
  async (token, { fulfillWithValue, rejecteWithValue }) => {
    try {
      const response = await axios.get(
  `${process.env.REACT_APP_BASE_URL}/user/logout`,
  {
    withCredentials: true, // must match backend
    headers: {
      "Content-Type": "application/json",
      "x-access-token": token ?? "",
      "Cache-Control": "no-cache,no-store",
      "Pragma": "no-cache",
    },
  }
);
      const processedData = await response.data;
      if (response.status === 200) {
        return fulfillWithValue(processedData);
      } else {
        return rejecteWithValue(processedData);
      }
    } catch (error) {
      if (error?.response?.status === 401) {
        removeUserSession();
        Window.location.href = "/user/login";
        return rejecteWithValue(error?.response?.data);
      }
      return rejecteWithValue(error?.response?.data);
    }
  }
);
const logoutSlice = createSlice({
  name: "logout",
  initialState: {
    user: {},
    loading: false,
    error: "",
    message: "",
    success: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(logoutAction.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.success = false;
      })
      .addCase(logoutAction.fulfilled, (state, { payload }) => {
        state.user = payload;
        state.loading = false;
        state.error = false;
        state.success = true;
        notify(payload.message, "success");
      })
      .addCase(logoutAction.rejected, (state, { payload }) => {
        state.user = payload;
        state.loading = false;
        state.error = true;
        state.success = false;
        notify(payload.message, "error");
      });
  },
});

export default logoutSlice.reducer;

//         try {
//             const response=await axios.get(`${process.env.REACT_APP_BASE_URL}/user/logout`,{
//                 withCredentials: true,
//                 headers:{
//                     "Content-Type":"application/json",
//                     "x-access-token":`${token?token:""}`,
//                     'Cache-Control':'no-cache,no-store',
//                     'Pragma':'no-cache'
// ,
//                 },
//             }
//         );
//         const processedData=await response.data;
//         if(response.status ===200){
//             return filfillWithValue(processedData);
//         }else{
//             return rejecteWithValue(processedData);

//         }
//         }
//     }

//      catch (error) {

//         }
