import React, { useState, useEffect } from "react";
import axios from "axios";
import "./CreateManager.css"; // Ensure this is correctly set up.
import { notify } from "../utils/utils";
import { fetchManagers } from "../redux/slice/manager/mangerSlice";

const CreateManager = ({onClose,editData,dispatch}) => {
  const [form, setForm] = useState({
    name: "",
    designation: "",
    organization: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editData) {
      setForm({
        id: editData.id,
        name: editData.name,
        designation: editData.designation,
        organization: editData.organization,
        email: editData.email,
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      

      if (editData) {
        // EDIT request
        const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/manager/editmanager`, form);
        if (response.data) {
          
          notify("success", "Manager updated successfully");
          
        }
      } else{
      const response=await axios.post(`${process.env.REACT_APP_BASE_URL}/manager/addManager`, form);
     
       if (response.data.status) {
        dispatch(fetchManagers());
              notify("success", "Vendor Added Successfully"); // Success notification

              
              if (onClose) onClose(); // Close modal if it exists
            } else {
              notify("error", response.data.message || "Failed to add vendor"); // Error notification if status is false
            }
             }
      setForm({ name: "", designation: "", organization: "", email: "" }); // Clear the form
    } catch (error) {
      if (error.response && error.response.data) {
        setError(error.response.data.error || "Failed to create user");
      } else {
        setError("Failed to connect to server");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-user-container">
      <h2>Create User</h2>
      <form onSubmit={handleSubmit}>
  
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="designation"
          placeholder="designation"
          value={form.designation}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="organization"
          placeholder="organization"
          value={form.organization}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Creating..." : "Create User"}
        </button>
      </form>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default CreateManager;
