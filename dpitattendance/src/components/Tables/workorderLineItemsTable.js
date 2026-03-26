import React, { useEffect, useState } from "react";
import axios from "axios";
import "./BillsTable.css";
import {notify} from "../../utils/utils"

const WorkorderLineItemsTable = () => {
  const [workorders, setWorkOrders] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [endingDates, setEndingDates] = useState({});

  useEffect(() => {
    Promise.all([
      axios.get(`${process.env.REACT_APP_BASE_URL}/workorder/getallworkorder`),
      axios.get(`${process.env.REACT_APP_BASE_URL}/worker/getWorker`),
    ])
      .then(([workordersRes, workersRes]) => {
        if (workordersRes.data?.data) {
          setWorkOrders(workordersRes.data.data);
          const initialDates = {};
          workordersRes.data.data.forEach((wo) => {
            initialDates[wo.WorkOrderNumber] = wo.work_order_end_date || "";
          });
          setEndingDates(initialDates);
        }
        if (workersRes.data?.data) {
          setWorkers(workersRes.data.data);
        }
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d)) return "";
    return d.toISOString().split("T")[0];
  };

  const handleDateChange = (workOrderNumber, value) => {
    setEndingDates((prev) => ({
      ...prev,
      [workOrderNumber]: value,
    }));
  };

  const handleSave = (row) => {
    axios.post(`${process.env.REACT_APP_BASE_URL}/LineItems/save`, {
        Names: row.Names.join(", "), // store as comma-separated in DB
        WorkOrderNumber: row.WorkOrderNumber,
        work_order_start_date: row.work_order_start_date,
        joining_date: row.JoiningDates.join(", "), 
        endingDates: endingDates[row.WorkOrderNumber] || null,
        work_order_end_date: row.work_order_end_date,
      })
      .then((res) => {
        notify("success","Saved Successfully")
      })
      .catch((err) => {
        console.error(err);
        alert("Error saving data");
      });
  };

  const mergedData = workorders.map((wo) => {
    const matchingWorkers = workers.filter(
      (w) => w.WorkOrderNumber === wo.WorkOrderNumber
    );
    return {
      ...wo,
      Names: matchingWorkers.map((w) => w.Name) || [],
      JoiningDates: matchingWorkers.map((w) => formatDate(w.joining_date)) || [],
    };
  });

  return (
    <div className="workorder-dashboard">
      <div className="dashboard-header">
        <h2>Project & Work Order Billing</h2>
      </div>

      {mergedData.length > 0 ? (
        <div className="table-container">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Names</th>
                  <th>Work Order No</th>
                  <th>Work Order Start</th>
                  <th>Joining Dates</th>
                  <th>Work Order End</th>
                  <th>Ending Date (Editable)</th>
                  <th>Created At</th>
                  <th>Updated At</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {mergedData.map((row, index) => (
                  <tr key={index}>
                    <td style={{ whiteSpace: "pre-line" }}>
                      {row.Names.join("\n")}
                    </td>
                    <td>{row.WorkOrderNumber}</td>
                    <td>{formatDate(row.work_order_start_date)}</td>
                    <td style={{ whiteSpace: "pre-line" }}>
                      {row.JoiningDates.join("\n")}
                    </td>
                    <td>{formatDate(row.work_order_end_date)}</td>
                    <td>
                      <input
                      style={{border:"none", background:"none"}}
                        type="date"
                        value={formatDate(endingDates[row.WorkOrderNumber])}
                        onChange={(e) =>
                          handleDateChange(row.WorkOrderNumber, e.target.value)
                        }
                      />
                    </td>
                    <td>{formatDate(row.createdAt)}</td>
                    <td>{formatDate(row.updatedAt)}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        onClick={() => handleSave(row)}
                      >
                        Save
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <p>No work orders found.</p>
      )}
    </div>
  );
};

export default WorkorderLineItemsTable;
