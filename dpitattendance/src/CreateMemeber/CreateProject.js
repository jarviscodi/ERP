
import React, { useEffect, useState } from "react";
import axios from "axios";
import { notify } from "../utils/utils";
import { useDispatch, useSelector } from "react-redux";
import { fetchworkorders } from "../redux/slice/workorder/workorder.Slice";
import { fetchManagers } from "../redux/slice/manager/mangerSlice";

const CreateProject = ({ onClose }) => {
  const dispatch=useDispatch()
  const [formData, setFormData] = useState({
    ProjectID:"",
    ProjectName: "",
    Budget: "",
    ManagerId: "",
    AllowedLeave: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const { workorders } = useSelector((state) => state.workorderSlice);
const { managers } = useSelector((state) => state.manager);
   useEffect(()=>{
      dispatch(fetchworkorders())
      dispatch(fetchManagers())
    },[])

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/project/addProject`,
        formData
      );

      if (response.status === 200) {
        notify("success", "Project added successfully");
        setFormData({
          ProjectID:"",
          ProjectName: "",
      
          
          Budget: "",
          ManagerId: "",
          AllowedLeave: ""
        });
        if (onClose) onClose();
      } else {
        notify("error", response.data.message || "Failed to add project");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong";
      setError(errorMessage);
      notify("error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Add New Project</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {[
               { label: "ProjectID", name: "ProjectID" },
              { label: "Project Name", name: "ProjectName" },

              
              { label: "Budget", name: "Budget", type: "number" },
              { label: "Allowed Leave", name: "AllowedLeave", type: "number" }
            ].map(({ label, name, type = "text" }) => (
              <div className="mb-3" key={name}>
                <label className="form-label">{label}</label>
                <input
                  type={type}
                  name={name}
                  className="form-control"
                  value={formData[name]}
                  placeholder={`Enter ${label}`}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}

            {error && (
              <div className="alert alert-danger mt-2">{error}</div>
            )}

            
                 
        <div className="mb-3">
          <label className="form-label">Manager Name</label>
          <select
            className="form-control"
            type="text"
            name="ManagerId"
            value={formData.ManagerId}
            onChange={handleChange}
            required

          >
             <option value="">Select </option>
            {
              managers.map((data)=>(
               
            <option value={data.id}>{data.name}</option>
              ))
            }
          </select>
        </div>
            

            <div className="d-flex justify-content-end mt-4">
              <button
                type="submit"
                className="btn btn-primary me-2"
                disabled={isLoading}
              >
                {isLoading ? "Submitting..." : "Add Project"}
              </button>
              {onClose && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;