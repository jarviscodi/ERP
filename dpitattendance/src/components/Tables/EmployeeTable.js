import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CreateWorker from "../../CreateMemeber/CreateWorker";
import Modal from "../Modal/Modal";
import { notify } from "../../utils/utils";
import './EmployeeTable.css';
import {
  deleteEmployee,
  fetchEmployee,
} from "../../redux/slice/employee/employeeSlice.js";

const EmployeesTable = () => {
  const dispatch = useDispatch();

  //  FIXED: renamed `employee` to `employees` to match slice state
  const { employees = [], loading, error } = useSelector((state) => state.employees);

  const [showForm, setShowForm] = useState(false);
  const [editingemployees, setEditingemployees] = useState(null);

  useEffect(() => {
    dispatch(fetchEmployee());
  }, [dispatch]);

  const handleAdd = () => {
    setEditingemployees(null);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingemployees(null);
  };

  const handleEdit = (emp) => {
    setEditingemployees(emp);
    setShowForm(true);
  };

  const handleDelete = async (attendance_id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
    if (confirmDelete) {
      try {
        await dispatch(deleteEmployee({ attendance_id }));
        notify("success", "Manager deleted successfully");
        dispatch(fetchEmployee()); // refresh after deletion
      } catch (err) {
         notify("error", "Failed to edit");
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Loading employees data...</p>
      </div>
    );
  }

  return (
    <div className="vendor-dashboard">
      <div className="dashboard-header">
        <h3>Employees Records</h3>
        <button className="add-vendor-btn" onClick={handleAdd}>
          Add New Employee
        </button>
      </div>

      {showForm && (
        <Modal onClose={handleClose}>
          <CreateWorker
            onClose={handleClose}
            editData={editingemployees}
            onSuccess={() => dispatch(fetchEmployee())}
          />
        </Modal>
      )}

      {Array.isArray(employees) && employees.length === 0 ? (
        <div className="empsty-state">
          <h4>No Worker is added yet</h4>
          <p>Start by adding a new Worker to the system.</p>
        </div>
      ) : (
        <div className="table-responsive" style={{    borderRadius: "20px"}}>
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>Project ID</th>
                <th>Name</th>
                <th>VendorID</th>
                <th>Description</th>
                <th>Projectdescription</th>
                <th>Hired Through</th>
                <th>Other Details</th>
                <th>W/O (Yrs)</th>
                <th>W/O (Months)</th>
                <th>IB Verified</th>
                <th>IB Success Date</th>
                <th>IB Failure Reason</th>
                <th>IB Submission Date</th>
                <th>Joining Date</th>
                <th>WorkOrderNumber</th>
                <th>WO Start Date</th>
                <th>WO END Date</th>
                <th>Attendance ID</th>
                <th>Emannelment</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.Name}</td>
                  <td>{emp.vendorId}</td>
                  <td>{emp.Description}</td>
                  <td>{emp.Projectdescription}</td>
                  <td>{emp.hired_through}</td>
                  <td>{emp.hired_through_others_detail || "-"}</td>
                  <td>{emp.work_order_years}</td>
                  <td>{emp.work_order_months}</td>
                  <td>{emp.ib_verified}</td>
                  <td>{emp.ib_success_date?.split("T")[0] || "-"}</td>
                  <td>{emp.ib_failure_reason || "-"}</td>
                  <td>{emp.ib_submission_date?.split("T")[0] || "-"}</td>
                  <td>{emp.joining_date?.split("T")[0] || "-"}</td>
                  <td>{emp.WorkOrderNumber || "-"}</td>
                  <td>{emp.work_order_start_date || "-"}</td>
                  <td>{emp.work_order_end_date || "-"}</td>
                  <td>{emp.attendance_id}</td>
                  <td>{emp.emannelment}</td>
                  <td>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleEdit(emp)}
                    >
                      Edit
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(emp.attendance_id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeesTable;
