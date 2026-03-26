const express = require("express")
// const user = require("./user.route")
// const auth = require("./auth")

const hrRoute=require("./hr.route")
const userRoute=require("./user.route")
const managerRoute=require("./manager.route")
const workerRoute=require("./Worker.route")
const vendorRoute=require("./vendor.route")
const projectRoute=require("./project.route");
const holidayRoute=require("./holiday.route");
const mprRoute=require("./mpr.route");
const attendanceRoute=require("./attendance.route.js");
const routeAttendance=require("./route.attendance.js");
const leaveRoute =require("./miscelleneous.route.js");
const workorderRoute=require("./workorder.route.js")
const billsRoute=require("./Bills.route.js");
const LineItemsRoute=require("./workorderLineItems.route.js")
const captchaRoute=require("./captcha.route.js");

const router = express.Router()

const defaultRoutes =[
     {
        path:"/hr",
        route:hrRoute
    },
    {
        path:"/user",
        route:userRoute
    },


    {
        path:"/manager",
        route:managerRoute

    },
    {
          path:"/worker",
          route:workerRoute

    },
    {
        path:"/vendor",
        route:vendorRoute
    },
    {
        path:"/project",
        route:projectRoute
    },
    {
        path:"/holiday",
        route:holidayRoute
    },
    {
        path:"/attendance",
        route:attendanceRoute
    },
    {
        path:"/demoattendance",
        route:routeAttendance
    },
    {
        path:"/mpr",
        route:mprRoute
    },
    {
        path:"/leave",
        route:leaveRoute
    },
    { path:"/workorder",
    route:workorderRoute
},
{
    path:"/Bills",
    route:billsRoute
},
{
    path:"/LineItems",
    route:LineItemsRoute
},
{
    path:"/captcha",
    route:captchaRoute
}
   

];
 defaultRoutes.forEach((route)=>{
    router.use(route.path , route.route)
 });
 module.exports = router;