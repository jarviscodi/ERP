// src/components/MPRList.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import downloadPDF from '../Modal/MprPdf';

export default function MPRList() {
  const [mprs, setMprs] = useState([]);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/mpr/list`)
      .then((r) => setMprs(r.data))
      .catch(console.error);
  }, []);

  const handleDowanloadMpr = async (projectId, monthId, vendorId, WorkOrderNo) => {
    try {
      // ✅ monthId from backend is in "MM-YYYY" format (from listMPR)
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/mpr/getMpr?projectId=${projectId}&monthId=${monthId}&vendorId=${vendorId}&WorkOrderNo=${WorkOrderNo}`
      );

      // This contains: ProjectName, ManagerName, workOrderNo, Month, and mprData (all employees)
      downloadPDF(res.data); // Send to PDF generator
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-3">MPR Details</h2>
      <table className="table table-bordered text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th>Employee Name</th>
            <th>Project ID</th>
            <th>Vendor Name</th>
            <th>Work Order No</th> {/* ✅ Added */}
            <th>Month</th>
            <th>Download</th>
          </tr>
        </thead>
        <tbody>
          {mprs.map((m) => (
            <tr key={m.project_id}>
              <td>
                {m.employeeName.map((data, i) => (
                  <p key={i}>{data}</p>
                ))}
              </td>
              <td>{m.project_id}</td>
              <td>{m.vendor_name}</td>
              <td>{m.project_WorkOrderNo || "N/A"}</td> {/* ✅ Show WorkOrderNo */}
              <td>{m.month}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    handleDowanloadMpr(
                      m.project_id,
                      m.month, // already in MM-YYYY format from listMPR
                      m.vendorId,
                      m.project_WorkOrderNo
                    )
                  }
                >
                  Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
