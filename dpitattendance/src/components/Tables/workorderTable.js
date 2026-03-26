import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchworkorders as fetchWorkOrders,
} from '../../redux/slice/workorder/workorder.Slice';
import axios from "axios";
import './WorkOrderTable.css';
import { notify } from '../../utils/utils';
import Modal from '../Modal/Modal';
import CreateWorkOrder from '../../CreateMemeber/CreateWorkOrder';

const WorkOrderTable = () => {
  const dispatch = useDispatch();

  const { workorders , loading, error } = useSelector((state) => state.workorderSlice);
// console.log(workorders,"himanshuhimanshu");
const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editWorkOrder, setEditWorkOrder] = useState(null);
  const [workOrder, setworkOrder]=useState([])

  useEffect(() => {
    dispatch(fetchWorkOrders());
  }, [dispatch]);

  const handleAdd = () => {
    setEditWorkOrder(null);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditWorkOrder(null);
  };
useEffect(() => {
  const fetchProjects = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_BASE_URL}/project/getProject`);
      const data = await res.json();
      setProjects(data.projects || []);  // depends on API response shape
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  fetchProjects();
}, []);
  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Loading work order data...</p>
      </div>
    );
  }
  const deleteWorkOrder = async (WorkOrderNumber) => {
  try {
    await axios.delete(`http://localhost:5000/workorder/deleteWorkorder`, {
      params: { WorkOrderNumber }   // ✅ send WorkOrderNumber as query param
    });

    // Updategg state after delete
    setworkOrder((prevOrders) =>
      prevOrders.filter((order) => order.WorkOrderNumber !== WorkOrderNumber)
    );

    notify("success", "Deleted Successfully");
    dispatch(fetchWorkOrders()); // refresh list after delete
  } catch (error) {
    console.error("Error deleting workorder:", error);
    notify("error", "Delete Unsuccessful");
  }
};

const getProjectID = (ProjectID) => {
  if (!Array.isArray(projects)) return "N/A"; 
  const project = projects.find((p) => p.ProjectID === ProjectID);
  return project
};

  return (
    <div className="workorder-dashboard">
      <div className="dashboard-header">
        <h3>Work Order Record</h3>
        <button className="add-vendor-btn" onClick={handleAdd}>
    
          Add 
    
        </button>
      </div>

      {showForm && (
        <Modal onClose={handleClose}>
          <CreateWorkOrder
            onClose={handleClose}
            editData={editWorkOrder}
            onSuccess={() => dispatch(fetchWorkOrders())}
          />
        </Modal>
      )}

      { workorders.length === 0 ? (
        <div className="empty-state">
          <h4>No work orders found</h4>
          <p>Start by adding a new work order to the system.</p>
        </div>
      ) : (
        <div className="table-container">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Work Order Number</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>ProjectID</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {workorders.map((order, index) => (
                  <tr key={order.id}>
                    <td>{index + 1}</td>
                    <td>{order.WorkOrderNumber}</td>
                    <td>{order.work_order_start_date}</td>
                    <td>{order.work_order_end_date}</td>
                    <td>{order.ProjectID}</td>

                    <td>
                      <div className="action-buttons">
                       <button
  className="btn btn-delete"
  onClick={() => deleteWorkOrder(order.WorkOrderNumber)}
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

export default WorkOrderTable;
