import React, { useState, useEffect } from "react";
import axios from "axios";
import "./CreateVendor.css";
import { notify } from "../utils/utils";

const CreateVendor = ({ onClose, editData }) => {
  const [vendorName, setVendorName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Prefill name if editing
  useEffect(() => {
    if (editData) {
      setVendorName(editData.Vendor); // or editData.name based on backend
    }
  }, [editData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (editData) {
        // ✅ Edit vendor
        const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/vendor/editVendor`, {
          id: editData.id,
          name: vendorName,
        });

        if (response.data.success) {
          notify("success", "Vendor updated successfully");
          if (onClose) onClose();
        } else {
          notify("error", response.data.message || "Failed to update vendor");
        }
      } else {
        // ✅ Add vendor
        const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/vendor/addVendor`, {
          Vendor: vendorName,
        });

        if (response.data.success) {
          notify("success", "Vendor added successfully");
          setVendorName("");
          if (onClose) onClose();
        } else {
          notify("error", response.data.message || "Failed to add vendor");
        }
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || "Vendor already listed";
      setError(errorMessage);
      notify("error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-user-container">
      <h2>{editData ? "Edit Vendor" : "Add New Vendor"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Vendor Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Vendor Name"
            value={vendorName}
            onChange={(e) => setVendorName(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={isLoading}
        >
          {isLoading
            ? editData
              ? "Updating..."
              : "Adding..."
            : editData
            ? "Update Vendor"
            : "Add Vendor"}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default CreateVendor;



// import React, { useState } from "react";
// import axios from "axios";
// import "./CreateVendor.css";
// import { notify } from "../utils/utils";

// const CreateVendor = ({ onClose }) => {
//   const [vendorName, setVendorName] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError("");
    
//     try {
//       const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/vendor/addvendor`, {
//         Vendor: vendorName // Ensure this matches the backend expectation
//       });

//       if (response.data.success) {
//         alert("success", "Vendor Added Successfully");
//         setVendorName("");
//         if (onClose) onClose();
//       } else {
//         alert("error", response.data.message || "Failed to add vendor");
//       }
//     } catch (error) {
//       const errorMessage = error.response?.data?.error || "Vendor already listed";
//       setError(errorMessage);
//       notify("error", "Failed to Add Vendor");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     setVendorName(e.target.value);
//   };

//   return (
//     <div className="create-user-container">
//       <h2>Add New Vendor</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label className="form-label">Vendor Name</label>
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Enter Vendor Name"
//             value={vendorName}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           className="btn btn-primary w-100"
//           disabled={isLoading}
//         >
//           {isLoading ? "Adding..." : "Add Vendor"}
//         </button>
//       </form>
      
//       {error && <p className="error-message">{error}</p>}
//     </div>
//   );
// };

// export default CreateVendor;