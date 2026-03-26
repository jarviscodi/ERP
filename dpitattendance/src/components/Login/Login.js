import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Login.css";
import { useNavigate, Link, Outlet } from "react-router-dom";
import { notify } from "../../utils/utils";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { loginAction } from "../../redux/slice/auth/loginSlice";
import { getCookieAction } from "../../redux/slice/auth/getCookiesDataSlice";
import { loginSchema } from "../../utils/schema";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getCookieData } = useSelector((state) => state.getCookiesDataSlice || {});

  const [captchaImg, setCaptchaImg] = useState("");

  // Fetch captcha from backend
  const loadCaptcha = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/captcha/captcha`);
      if (res.data.image) {
        setCaptchaImg(res.data.image);
      }
    } catch (err) {
      console.error("Error loading captcha:", err);
    }
  };

  useEffect(() => {
    dispatch(getCookieAction());
    loadCaptcha(); // load captcha on mount
  }, [dispatch]);

  useEffect(() => {
    if (getCookieData && getCookieData.role) {
      const role = getCookieData.role;
      if (role === "HR") navigate("/HR");
      else if (["CEO", "DDG"].includes(role)) navigate("/superior");
      else if (role === "Manager") navigate("/manager");
    }
  }, [getCookieData, navigate]);

  const formik = useFormik({
    initialValues: { email: "", password: "", captcha: "" },
    validationSchema: loginSchema, 
    onSubmit: (values) => {
      dispatch(loginAction(values)).then((res) => {
        if (res.type === "login/fulfilled" && res.payload?.data) {
          const userRole = res.payload.data.role;
          const token = res.payload.data.accessToken;

          notify("success", "Login successfully");

          localStorage.setItem("user", JSON.stringify(res.payload));
          localStorage.setItem("token", token);
          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

          if (userRole === "HR") navigate("/HR");
          else if (["CEO", "DDG"].includes(userRole)) navigate("/superior");
          else if (userRole === "Manager") navigate("/manager");
          else notify("error", "Unauthorized role");

          dispatch(getCookieAction());
        } else {
          notify("error", "Login failed");
          loadCaptcha(); // refresh captcha on failure
          formik.setFieldValue("captcha", ""); // clear captcha field
        }
      });
    },
  });

  return (
      <div className="login-page">
    {/* Header */}
    <header className="login-header">
      <div className="header-left">
        <img src="heaelogo.png" alt="Logo" className="header-logo" />
      </div>
      <div className="header-center">
        <h1>DPIT Information System</h1>
      </div>
    </header>
    <div className="login-container">
      
      <div className="Avatar">
        
  <img src="gov1 (3).png" alt="Logo" />
</div>

      <h2>Login</h2>
      <form onSubmit={formik.handleSubmit}>
        <div className="input-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.email && formik.touched.email && (
            <div style={{ color: "red" }}>{formik.errors.email}</div>
          )}
        </div>

        <div className="input-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.password && formik.touched.password && (
            <div style={{ color: "red" }}>{formik.errors.password}</div>
          )}
        </div>

        {/* Captcha Section */}
        <div className="input-group captcha-group">
          {captchaImg && (
            <div>
              <img
                src={captchaImg}
                alt="captcha"
                style={{ border: "1px solid #ccc", marginBottom: "10px" }}
              />
              <button type="button" onClick={loadCaptcha} style={{ marginLeft: "10px",marginBottom:"10px", border:"none",background: "#09c",borderRadius: "6px"}}>
                Refresh
              </button>
            </div>
          )}
          <input
            type="text"
            name="captcha"
            placeholder="Enter Captcha"
            value={formik.values.captcha}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.captcha && formik.touched.captcha && (
            <div style={{ color: "red" }}>{formik.errors.captcha}</div>
          )}
        </div>

        <div className="remember-me">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#" style={{ color: "#187bcd", textDecoration: "none" }}>
            Forgot password?
          </a>
        </div>

        <button type="submit">LOGIN</button>
       
      </form>
      <Outlet />
    </div>
    </div>
  );
};

export default Login;
