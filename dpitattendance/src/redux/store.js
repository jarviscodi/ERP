import { configureStore } from "@reduxjs/toolkit";
import login from "./slice/auth/loginSlice.js"
import managerSlice from "./slice/manager/mangerSlice.js"
import employeeSlice from "./slice/employee/employeeSlice.js"
import getCookiesDataSlice from "./slice/auth/getCookiesDataSlice.js"
import holiday from './slice/holiday/holiday.Slice';
import attendancesDataSlice from './slice/Attendance/attendance.Slice';
import getMprDataSlice from './slice/mpr/getMprDataSlice.js';
import vendorSlice from '../redux/slice/vendor.Slice.js'
import miscellaneousSlice from '../redux/slice/Miscellaneous/miscellaneous.Slice';
import workorderSlice from '../redux/slice/workorder/workorder.Slice';
import authenticateSlice from "./slice/auth/authenticateSlice.js"
export const store=configureStore({
    reducer:{
        loginSlic:login,
        authenticateSlice:authenticateSlice,
        manager: managerSlice,
        employees:employeeSlice,
        getCookiesDataSlice:getCookiesDataSlice,
        holiday:holiday,
        attendancesDataSlice: attendancesDataSlice,
        getMprDataSlice:getMprDataSlice,
        miscellaneousSlice:miscellaneousSlice,
        workorderSlice: workorderSlice,

        

         
    }
})