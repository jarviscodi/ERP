
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CreateManager from "../../CreateMemeber/CreateManager";
import Modal from "../Modal/Modal";
import { notify } from "../../utils/utils";
import "./VendorTable.css";
import {
  fetchManagers,
  deleteManager,
} from "../../redux/slice/manager/mangerSlice.js";

const ManagerTable = () => {
  const dispatch = useDispatch();

  //  Added default fallback value [] for safety
  const { managers = [], loading, error } = useSelector((state) => state.manager);

  const [showForm, setShowForm] = useState(false);
  const [editingManager, setEditingManager] = useState(null);
  

  useEffect(() => {
    dispatch(fetchManagers());
  }, [dispatch]);

  const handleAdd = () => {
    setEditingManager(null);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingManager(null);
  };

  const handleEdit = (manager) => {
    setEditingManager(manager);
    setShowForm(true);
  };

  const handleDelete = async (id,name,email,designation,organization) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this manager?");
    if (confirmDelete) {
      try {
       await dispatch(deleteManager({ email })).unwrap();

        notify("success", "Manager deleted successfully");
        dispatch(fetchManagers()); // optional: refresh after deletion
      } catch (err) {
        notify("error", "Failed to delete");
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Loading Manager data...</p>
      </div>
    );
  }

  return (
    <div className="vendor-dashboard">
      <div className="dashboard-header">
        <h3>Manager Records</h3>
        <button className="add-vendor-btn" onClick={handleAdd}>
          Add New Manager
        </button>
      </div>

      {showForm && (
        <Modal onClose={handleClose}>
          <CreateManager
            onClose={handleClose}
            editData={editingManager}
            onSuccess={() => dispatch(fetchManagers())}
          />
        </Modal>
      )}

      {/*  Protected .length with Array.isArray() */}
      {Array.isArray(managers) && managers.length === 0 ? (
        <div className="empty-state">
          <h4>No managers found</h4>
          <p>Start by adding a new manager to the system.</p>
        </div>
      ) : (
        <div className="table-container">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>NAME</th>
                  <th>Designation</th>
                  <th>Organization</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {managers.map((manager) => (
                  <tr key={manager.id}>
                    <td>{manager.id}</td>
                    <td>{manager.name}</td>
                    <td>{manager.designation}</td>
                    <td>{manager.organization}</td>
                    <td>{manager.email}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-edit"
                          onClick={() => handleEdit(manager)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-delete"
                          onClick={() =>
                            handleDelete(manager.id,manager.name,manager.email,manager.designation,manager.organization)
                          }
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

export default ManagerTable;
