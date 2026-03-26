import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import Login from "./components/Login/Login";
import CreateUser from "./CreateMemeber/CreateUser";
import DashboardHR from "./components/Dashboards/DashboardHR";
import CreateWorker from "./CreateMemeber/CreateWorker";
import CreateVendor from "./CreateMemeber/CreateVendor";
import CreateManager from "./CreateMemeber/CreateManager";
import DashboardManager from "./components/Dashboards/DashboardManager";
import DashboardCeo from "./components/Dashboards/DashboardCeo";
import Error404 from "./components/pageError/Error404";
import { ToastContainer } from "react-toastify";

import axios from "axios";
import RoleProtectedRoute from "./components/ProtectedRoute";

// 🔐 Fix: Restore token after refresh
const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

const App = () => {
  return (
    <Router>
      <ToastContainer />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/CreateUser" element={<CreateUser />} />

        {/* Protected Routes by Role */}
        <Route
          path="/HR"
          element={
            <RoleProtectedRoute allowedRoles={["HR"]}>
              <DashboardHR />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/manager"
          element={
            <RoleProtectedRoute allowedRoles={["Manager"]}>
              <DashboardManager />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/superior"
          element={
            <RoleProtectedRoute allowedRoles={["CEO", "DDG"]}>
              <DashboardCeo />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/CreateWorker"
          element={
            <RoleProtectedRoute allowedRoles={["HR"]}>
              <CreateWorker />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/CreateVendor"
          element={
            <RoleProtectedRoute allowedRoles={["HR"]}>
              <CreateVendor />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/CreateManager"
          element={
            <RoleProtectedRoute allowedRoles={["HR"]}>
              <CreateManager />
            </RoleProtectedRoute>
          }
        />

        {/* 404 Route */}
        <Route path="*" element={<Error404 />} />
      </Routes>
    </Router>
  );
};

export default App;
