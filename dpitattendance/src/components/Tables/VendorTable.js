import React, { useEffect, useState } from "react";
import axios from "axios";
import CreateVendor from "../../CreateMemeber/CreateVendor";
import Modal from "../Modal/Modal";
import { notify } from "../../utils/utils";
import './VendorTable.css';

const VendorTable = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // Extracted fetch function for reuse
  const fetchVendors = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/vendor/getVendor`);
      const vendorData = res.data.vendors;
      setVendors(vendorData);
    } catch (err) {
      console.error("Fetch failed:", err);
      setVendors([]);
    } finally {
      setLoading(false);
    }
  };
    const deleteVendor = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/vendor/deleteVendor/${id}`);
      // Remove vendor from state
      setVendors(vendors.filter(vendor => vendor.id !== id));
     notify("success","Vendor Deleted Successfully")
    } catch (error) {
      console.error('Error deleting vendor:', error);
      notify("Error","Vendor not Deleted Successfully")
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const handleAdd = () => {
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    fetchVendors(); // Refresh after modal close
  };

  const [editingVendor, setEditingVendor] = useState(null);
  const handleEdit = (id) => {
    setEditingVendor();
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vendor?"
    );
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:5000/vendor/deleteVendor/${id}`);
        notify("success", "Vendor deleted successfully");
        fetchVendors(); // Refresh after delete
      } catch (error) {
        notify("error", "Delete failed. Please try again.");
        console.error(error);
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Loading vendor data...</p>
      </div>
    );
  }

  return (
    <div className="vendor-dashboard">
      <div className="dashboard-header">
        <h3>Vendor Records</h3>
        <button className="add-vendor-btn" onClick={handleAdd}>
          Add New Vendor
        </button>
      </div>

      {showForm && (
        <Modal onClose={handleClose}>
          <CreateVendor onClose={handleClose} 
          editData={editingVendor}
          onSuccess={()=>dispatchEvent(fetchVendors())}/>
        </Modal>
      )}

      {vendors.length === 0 ? (
        <div className="empty-state">
          <h4>No vendors found</h4>
          <p>Start by adding a new vendor to the system.</p>
        </div>
      ) : (
        <div className="table-container">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Name</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((vendor, index) => (
                  <tr key={vendor.id}>
                    <td>{vendor.id}</td>
                    <td>{vendor.Vendor}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-edit"
                          onClick={() => handleEdit(vendor.id)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-delete"
                          onClick={() => deleteVendor(vendor.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorTable;
