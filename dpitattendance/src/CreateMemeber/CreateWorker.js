import React, { useState, useEffect } from "react";
import axios from "axios";
import "./CreateWorker.css";
import { notify } from "../utils/utils";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import {
  addEmployee,
  fetchEmployee,
} from "../redux/slice/employee/employeeSlice";
import { fetchDateByworkNum, fetchworkorders } from "../redux/slice/workorder/workorder.Slice";

const CreateWorker = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    id: "",
    Name: "",
    Description: "",
    Projectdescription: "",
    hired_through: "",
    hired_through_others_detail: "",
    work_order_years: "",
    work_order_months: "",
    ib_verified: "",
    ib_success_date: "",
    ib_failure_reason: "",
    ib_submission_date: "",
    WorkOrderNumber: "",
    work_order_start_date: "",
    work_order_end_date: "",
    joining_date: "",
    attendance_id: "",
    emannelment: "",
  });
  const [projects, setProjects] = useState([]);
  const [vendorList, setVendorList] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [selectedVendorId, setSelectedVendorId] = useState("");
  const [employeeList, setEmployeeList] = useState([]);
  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/demoattendance/get-data-attend`)
      .then((res) => {
        if (res.status === 200 && res.data.data) {
          const names = res.data.data.map((emp) => emp.name);
          setEmployeeList(names);
        }
      })
      .catch((err) => {
        console.error("Error fetching employee names", err);
      });
  }, []);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/project/getProject`) // Adjust API path as needed
      .then((res) => {
        if (res.status === 200) {
          setProjects(res.data.projects);
        }
      })
      .catch((err) => {
        console.error("Error fetching projects", err);
      });

    axios
      .get(`${process.env.REACT_APP_BASE_URL}/vendor/getVendor`)
      .then((res) => {
        if (res.status === 200) {
          setVendorList(res.data.vendors);
        }
      })
      .catch((err) => {
        console.error("Error fetching projects", err);
      });
  }, []);
  const [emannelmentOptions, setEmannelmentOptions] = useState([
    "Tier III website design",
    "Junior Auditor",
    "Officer Support",
    "Social Media",
    "HAL",
    "None",
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChangeall = (e) => {
    const { name, value } = e.target;
    const resetIB =
      name === "ib_verified"
        ? { ib_success_date: "", ib_failure_reason: "", ib_submission_date: "" }
        : {};
    setForm((prev) => ({ ...prev, [name]: value, ...resetIB }));
  };

  const handleHiredThrough = (e) => {
    const { value } = e.target;
    setForm((prev) => ({
      ...prev,
      hired_through: value,
      hired_through_others_detail:
        value === "Others" ? prev.hired_through_others_detail : "",
    }));
  };

  const onAddNewEmannelment = () => {
    const newValue = prompt("Enter new emannelment option:");
    if (newValue && !emannelmentOptions.includes(newValue)) {
      setEmannelmentOptions((prev) => [...prev, newValue]);
      setForm((prev) => ({ ...prev, emannelment: newValue }));
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsLoading(true);
  //   setError("");

  //   const payload = {
  //     ...form,
  //     id: selectedProjectId,
  //     vendorId: selectedVendorId,
  //   };

  //   if (form.ib_verified !== "Yes") payload.ib_success_date = "";
  //   if (form.ib_verified !== "No") payload.ib_failure_reason = "";
  //   if (form.ib_verified !== "Ongoing") payload.ib_submission_date = "";

  //   try {
  //     await axios.post("http://localhost:5000/worker/addWorker", payload);
  //     notify("Success", "Worker created successfully");

  //     // Reset all form states
  //     setForm({
  //       id: "",
  //       Name: "",
  //       Description: "",
  //       Projectdescription: "",
  //       hired_through: "",
  //       hired_through_others_detail: "",
  //       work_order_years: "",
  //       work_order_months: "",
  //       ib_verified: "",
  //       ib_success_date: "",
  //       ib_failure_reason: "",
  //       ib_submission_date: "",
  //       work_order_start_date: "",
  //       joining_date: "",
  //       attendance_id: "",
  //       emannelment: "",
  //     });
  //     setSelectedProjectId("");
  //     setSelectedVendorId("");

  //     // Navigate after a short delay (optional)
  //     setTimeout(() => {
  //       navigate("/HR");
  //     }, 500);
  //   } catch (error) {
  //     if (error.response && error.response.data) {
  //       setError(error.response.data.message || "Failed to create user");
  //     } else {
  //       setError("Failed to connect to server");
  //     }
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  const [isSubmitFlag, setIsSubmitFlag] = useState(false);
  const [workorderId,setworkorderId]=useState("")
  const { success: addSuccess } = useSelector((state) => state.employees);
 const { workorders ,getDateByworkNum} = useSelector((state) => state.workorderSlice);
 console.log(getDateByworkNum,"getDateByworkNum");
 
  useEffect(() => {
    if (addSuccess && isSubmitFlag) {
      dispatch(fetchEmployee());
    }
  }, [isSubmitFlag, addSuccess]);

  useEffect(()=>{
    dispatch(fetchworkorders())
  },[])

  useEffect(()=>{
    workorders&&dispatch(fetchDateByworkNum(workorderId))
  },[workorderId])

  const {
    values,
    handleBlur,
    handleChange,
    touched,
    handleSubmit,
    errors,
    resetForm,
    setFieldValue,
  } = useFormik({
    initialValues: {
      id: "",
      Name: "",
      Description: "",
      Projectdescription: "",
      hired_through: "",
      hired_through_others_detail: "",
      work_order_years: "",
      work_order_months: "",
      ib_verified: "",
      ib_success_date: "",
      ib_failure_reason: "",
      ib_submission_date: "",
      WorkOrderNumber: "",
      work_order_start_date: "",
      work_order_end_date: "",
      joining_date: "",
      attendance_id: "",
      emannelment: "",
      vendorId: "",
      projectId: "",
    },
    onSubmit: (values, action) => {
      const newValues = {
        id: values.id,
        Name: values.Name,
        Description: values.Description,
        Projectdescription: values.Projectdescription,
        hired_through: values.hired_through,
        hired_through_others_detail: values.hired_through_others_detail,
        work_order_years: values.work_order_years,
        work_order_months: values.work_order_months,
        ib_verified: values.ib_verified,
        ib_success_date: values.ib_success_date,
        ib_failure_reason: values.ib_failure_reason,
        ib_submission_date: values.ib_submission_date,
        WorkOrderNumber: values.WorkOrderNumber,
        work_order_start_date: getDateByworkNum.work_order_start_date,
        work_order_end_date: getDateByworkNum.work_order_end_date,
        joining_date: values.joining_date,
        attendance_id: values.attendance_id,
        emannelment: values.emannelment,
        vendorId: values.vendorId,
        // projectId:values.projectId
      };
      dispatch(addEmployee(newValues));
      setIsSubmitFlag(true);
    },
  });

  return (
    <div className="create-user-container">
      <h2>Create User</h2>
      <form onSubmit={handleSubmit}>
        {/* Project ID */}
        <div className="mb-3">
          <label className="form-label">Project ID</label>
          <select
            name="id"
            className="form-control"
            value={values.id}
            // onChange={(e) => {
            //   setSelectedProjectId(e.target.value);
            //   setFieldValue("projectId",e.target.value);
            // }}
            onChange={handleChange}
            required
          >
            <option value="">Select Project</option>
            {projects.map((proj) => (
              <option key={proj.ProjectID} value={proj.ProjectID}>
                {proj.ProjectID}
              </option>
            ))}
          </select>
        </div>

        {/* ProjectName */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <select
            name="Name"
            className="form-control"
            value={values.Name}
            onChange={handleChange}
            required
          >
            <option value="">Select Employee</option>
            {employeeList.map((name, index) => (
              <option key={index} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* Vendor */}
        <div className="mb-3">
          <label className="form-label">Vendor</label>
          <select
            name="vendorId"
            type="text"
            className="form-control"
            value={values.vendorId}
            onChange={handleChange}
            required
          >
            <option value="">Select Vendor</option>
            {vendorList.map((ven) => (
              <option key={ven.id} value={ven.id}>
                {ven.Vendor}
              </option>
            ))}
          </select>
        </div>

        {/* ProjectName */}
        <div className="mb-3">
          <label className="form-label">Description</label>
          <input
            type="text"
            name="Description"
            className="form-control"
            placeholder="Enter Description"
            value={values.Description}
            onChange={handleChange}
            required
          />
        </div>

        {/* Project Description */}
        <div className="mb-3">
          <label className="form-label">Project Description</label>
          <input
            type="text"
            name="Projectdescription"
            className="form-control"
            placeholder="Enter Project Description"
            value={values.Projectdescription}
            onChange={handleChange}
            required
          />
        </div>

        {/* Hired Through */}
        <div className="mb-3">
          <label className="form-label d-block">Hired Through</label>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="hired_through"
              value="NICSI"
              id="hired-nicsi"
              checked={values.hired_through === "NICSI"}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="hired-nicsi">
              NICSI
            </label>
          </div>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="hired_through"
              value="HAL"
              id="hired-hal"
              checked={values.hired_through === "HAL"}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="hired-hal">
              HAL
            </label>
          </div>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="hired_through"
              value="Others"
              id="hired-others"
              checked={form.hired_through === "Others"}
              onChange={handleHiredThrough}
            />
            <label className="form-check-label" htmlFor="hired-others">
              Others
            </label>
          </div>

          {values.hired_through === "Others" && (
            <div className="mt-2">
              <input
                type="text"
                className="form-control"
                name="hired_through_others_detail"
                placeholder="Please specify"
                value={values.hired_through_others_detail}
                onChange={handleChange}
                required
              />
            </div>
          )}
        </div>

        {/* Work Order Duration */}
        <div className="mb-3 row">
          <div className="col-sm-6">
            <label className="form-label">Work Order: Years</label>
            <input
              type="number"
              name="work_order_years"
              className="form-control"
              min="0"
              placeholder="Years"
              value={values.work_order_years}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-6">
            <label className="form-label">Months</label>
            <input
              type="number"
              name="work_order_months"
              className="form-control"
              min="0"
              max="11"
              placeholder="Months"
              value={values.work_order_months}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* IB Verified */}
        <div className="mb-3">
          <label className="form-label">IB Verified</label>
          <select
            className="form-select"
            name="ib_verified"
            value={values.ib_verified}
            onChange={handleChange}
            required
          >
            <option value="">Select IB Status</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
            <option value="Ongoing">Ongoing</option>
          </select>
        </div>

        {/* Conditional Dates */}
        {values.ib_verified === "Yes" && (
          <div className="mb-3">
            <label className="form-label">IB Success Date</label>
            <input
              type="date"
              name="ib_success_date"
              className="form-control"
              value={values.ib_success_date || ""}
              onChange={handleChange}
            />
          </div>
        )}
        {values.ib_verified === "No" && (
          <div className="mb-3">
            <label className="form-label">Reason</label>
            <input
              type="text"
              name="ib_failure_reason"
              className="form-control"
              placeholder="Reason for not being IB Verified"
              value={values.ib_failure_reason || ""}
              onChange={handleChange}
            />
          </div>
        )}
        {values.ib_verified === "Ongoing" && (
          <div className="mb-3">
            <label className="form-label">IB Submission Date</label>
            <input
              type="date"
              name="ib_submission_date"
              className="form-control"
              value={values.ib_submission_date || ""}
              onChange={handleChange}
            />
          </div>
        )}
        {/*WorkOrderNumber */}
        <div className="mb-3">
          <label className="form-label">WorkOrderNumber</label>
          <select
            className="form-control"
            type="text"
            name="WorkOrderNumber"
            // value={values.WorkOrderNumber}
            // onChange={handleChange}
            required

            onChange={(e) => {
              setworkorderId(e.target.value);
              setFieldValue("WorkOrderNumber",e.target.value);
            }}

          >
             <option value="">Select WorkOrderNumber</option>
            {
              workorders.map((data)=>(
               
            <option value={data.WorkOrderNumber}>{data.WorkOrderNumber}</option>
              ))
            }
          </select>
        </div>

        {/* Work Order Start Date */}
        <div className="mb-3">
          <label className="form-label">Work Order Start Date</label>
          <input
            type="date"
            name="work_order_start_date"
            className="form-control"
            value={getDateByworkNum.work_order_start_date}
            // onChange={handleChange}
            required
          />
        </div>

        {/*workorder end date */}
        <div className="mb-3">
          <label className="form-label">Work Order End Date</label>
          <input
            type="date"
            name="work_order_end_date"
            className="form-control"
            value={getDateByworkNum.work_order_end_date}
            onChange={handleChange}
            required
          />
        </div>

        {/* Joining Date */}
        <div className="mb-3">
          <label className="form-label">Joining Date</label>
          <input
            type="date"
            name="joining_date"
            className="form-control"
            value={values.joining_date}
            onChange={handleChange}
            required
          />
        </div>

        {/* Employee Attendance ID */}
        <div className="mb-3">
          <label className="form-label">Employee Attendance ID</label>
          <input
            type="text"
            name="attendance_id"
            className="form-control"
            placeholder="Attendance ID"
            value={values.attendance_id}
            onChange={handleChange}
            required
          />
        </div>

        {/* NICSI Emannelment */}
        <div className="mb-3">
          <label className="form-label">NICSI Emannelment</label>
          <div className="d-flex">
            <select
              className="form-select"
              name="emannelment"
              value={values.emannelment}
              onChange={handleChange}
              required
            >
              <option value="">Select an option</option>
              {emannelmentOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn btn-link ms-2"
              style={{ whiteSpace: "nowrap" }}
              onClick={onAddNewEmannelment}
            >
              Add New
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={isLoading}
        >
          {isLoading ? "Creating..." : "Create User"}
        </button>
      </form>

      {error && (
        <p className="error-message">
          {typeof error === "object"
            ? error.sqlMessage || error.message || JSON.stringify(error)
            : error}
        </p>
      )}
    </div>
  );
};

export default CreateWorker;
