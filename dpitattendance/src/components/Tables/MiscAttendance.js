import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function MiscAttendance() {
  const [workers, setWorkers] = useState([]);
  const [formData, setFormData] = useState({
    workerId: '',
    Name: '',
    Date: '',
    Reason: ''
  });

  // Fetch workers from API on component mount
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/leave/miscList`);
        setWorkers(response.data.data || []);
      } catch (error) {
        console.error("Error fetching workers:", error);
      }
    };

    fetchWorkers();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    // If user selects workerId, auto-fill Name
    if (name === "workerId") {
      const selectedWorker = workers.find(w => w.id?.toString() === value);
      setFormData(prev => ({
        ...prev,
        workerId: value,
        Name: selectedWorker?.Name || ''
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Submit form data to API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${process.env.REACT_APP_BASE_URL}/leave/addAttendance`, formData);
      alert("Attendance added successfully!");
      setFormData({
        workerId: '',
        Name: '',
        Date: '',
        Reason: ''
      });
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-3">Miscellaneous Attendance</h2>

      <form onSubmit={handleSubmit} className="border p-3 rounded shadow-sm">
        <div className="mb-3">
          <label htmlFor="workerId" className="form-label">Select employee</label>
          <select
            className="form-select"
            name="workerId"
            value={formData.workerId}
            onChange={handleChange}
            required
          >
            <option value="">-- Select employee --</option>
            {workers.map((worker) => (
              <option key={worker.id} value={worker.attendance_id }>
                
                 {worker.Name} 
              </option>
            ))}
          </select>
        </div>
   

      

        <div className="mb-3">
          <label htmlFor="Date" className="form-label">Date</label>
          <input
            type="date"
            className="form-control"
            name="Date"
            value={formData.Date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="Reason" className="form-label">Reason for Attendance</label>
          <input
            type="text"
            className="form-control"
            name="Reason"
            value={formData.Reason}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">Submit Attendance</button>
      </form>
    </div>
  );
}
