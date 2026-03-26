import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Papa from "papaparse";
import { useDispatch, useSelector } from "react-redux";
import { attendanceAction } from "../../redux/slice/Attendance/attendance.Slice";
import "./AttendanceTable.css";
import { notify } from "../../utils/utils";
import axios from "axios";
// ADD THIS IMPORT
import { Modal, Button, Form } from "react-bootstrap";
import Search from "../Search";

const AttendancePortal = ({ attendanceData, isMonth, setIsMonth }) => {
  const dispatch = useDispatch();

  const [searchName, setSearchName] = useState("");
  const [allData, setAllData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // ADD THESE NEW STATES
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadMonth, setUploadMonth] = useState(new Date().getMonth());
  const [uploadYear, setUploadYear] = useState(new Date().getFullYear());

  const daysInMonth1 = new Date(
    selectedYear,
    parseInt(isMonth) + 1,
    0
  ).getDate();
  const days = Array.from({ length: daysInMonth1 }, (_, i) => i + 1);

  // Fetch attendance data when month or year changes
  useEffect(() => {
    fetchAttendanceData();
    setCurrentPage(0); // Reset to first page when month/year changes
  }, [isMonth, selectedYear]);

  useEffect(() => {
    const savedEmployees = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(savedEmployees);
  }, []);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    axios
      .get(`  ${process.env.REACT_APP_BASE_URL}/attendance/getAttendance`)
      .then((res) => {
        setAllData(res.data);
        setFilteredData(res.data); // this is the data you show in table
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, []);

  const fetchAttendanceData = async () => {
    setIsLoading(true);
    try {
      // Call your API with month and year
      const response = await dispatch(
        attendanceAction({
          monthId: isMonth,
          year: selectedYear,
        })
      );
      // Handle response if needed
    } catch (error) {
      console.error("Error fetching attendance:", error);
    } finally {
      setIsLoading(false);
    }
  };

 const handleSearch = () => {
  const filtered = attendanceData.filter((entry) =>
    (entry.name || "").toLowerCase().includes(searchName.toLowerCase())
  );
  setEmployees(filtered);
  setCurrentPage(0);
};


  // MODIFY THIS FUNCTION - Just show modal instead of uploading directly
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setShowUploadModal(true);
      event.target.value = ""; // Reset file input
    }
  };
  console.log(selectedFile, "selectedFile");

  // ADD THIS NEW FUNCTION for actual upload
  const handleConfirmUpload = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("monthId", uploadMonth); // Send 0-based month
    formData.append("year", uploadYear);

    try {
      setIsLoading(true);
      setShowUploadModal(false);

      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/demoattendance/import`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        notify("success", "Attendance Marked Successfully");
        // Switch to uploaded month/year
        setIsMonth(uploadMonth.toString());
        setSelectedYear(uploadYear);
        await dispatch(
          attendanceAction({
            monthId: (uploadMonth + 1).toString(),
            year: uploadYear,
          })
        );
        // Data will refresh automatically due to useEffect
      } else {
        alert("Error uploading file");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Error uploading file");
    } finally {
      setIsLoading(false);
      setSelectedFile(null);
    }
  };
  const processAttendanceData = (data) => {
    const updatedEmployees = {};
    setEmployees(
      Object.entries(updatedEmployees).map(([name, attendance]) => ({
        name,
        attendance,
      }))
    );
  };

  const addEmployee = () => {
    const name = prompt("Enter employee name:");
    if (name) {
      setEmployees([...employees, { name, status: "", shortfall: 0 }]);
    }
  };

  const employeesPerPage = 10;
  const totalPages = Math.ceil(
    (attendanceData?.length || 0) / employeesPerPage
  );
  const startIndex = currentPage * employeesPerPage;
  const paginatedEmployees =
    attendanceData?.slice(startIndex, startIndex + employeesPerPage) || [];

  // Generate year options (current year ± 2 years)
  const yearOptions = [];
  for (let i = currentYear - 2; i <= currentYear + 2; i++) {
    yearOptions.push(i);
  }

  // Get weekday for each date
  const getWeekdayClass = (day) => {
    const date = new Date(selectedYear, parseInt(isMonth), day);
    const weekday = date.getDay();
    return weekday === 0 || weekday === 6; // Sunday = 0, Saturday = 6
  };

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4" syle={{color:"white"}}>Attendance Portal</h1>
      <div className="flex justify-between items-center mb-2">
        <p className="text-sm font-medium">
          Total Employees: {filteredData.length}
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search by name"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="border px-3 py-1 rounded"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
          >
            Search
          </button>
          <button
            onClick={() => {
              setSearchName("");
              setFilteredData(allData);
            }}
            className="bg-gray-300 text-black px-3 py-1 rounded"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-4">
          <div className="input-group">
            <input
              type="file"
              className="form-control"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileUpload}
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={isMonth}
            onChange={(e) => setIsMonth(e.target.value)}
            disabled={isLoading}
          >
            {[
              { month: "January", id: 0 },
              { month: "February", id: 1 },
              { month: "March", id: 2 },
              { month: "April", id: 3 },
              { month: "May", id: 4 },
              { month: "June", id: 5 },
              { month: "July", id: 6 },
              { month: "August", id: 7 },
              { month: "September", id: 8 },
              { month: "October", id: 9 },
              { month: "November", id: 10 },
              { month: "December", id: 11 },
            ].map((m) => (
              <option key={m.id} value={m.id}>
                {m.month}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            disabled={isLoading}
          >
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ADD THIS MODAL */}
      <Modal show={showUploadModal} onHide={() => setShowUploadModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Select Upload Period</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>File</Form.Label>
              <Form.Control
                type="text"
                value={selectedFile?.name || ""}
                readOnly
                disabled
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Month</Form.Label>
              <Form.Select
                value={uploadMonth}
                onChange={(e) => setUploadMonth(parseInt(e.target.value))}
              >
                {[
                  { month: "January", id: 0 },
                  { month: "February", id: 1 },
                  { month: "March", id: 2 },
                  { month: "April", id: 3 },
                  { month: "May", id: 4 },
                  { month: "June", id: 5 },
                  { month: "July", id: 6 },
                  { month: "August", id: 7 },
                  { month: "September", id: 8 },
                  { month: "October", id: 9 },
                  { month: "November", id: 10 },
                  { month: "December", id: 11 },
                ].map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.month}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Year</Form.Label>
              <Form.Select
                value={uploadYear}
                onChange={(e) => setUploadYear(parseInt(e.target.value))}
              >
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowUploadModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirmUpload}>
            Upload
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Show loading indicator */}
      {isLoading && (
        <div className="text-center my-3">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Show total records and current page info */}
      {attendanceData && attendanceData.length > 0 && (
        <div className="d-flex justify-content-between mb-2">
          <span>Total Employees: {attendanceData.length}</span>
          <span>
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + employeesPerPage, attendanceData.length)}{" "}
            (Page {currentPage + 1} of {totalPages})
          </span>
        </div>
      )}

      <div className="attendance_table table-responsive">
        <table className="table table-bordered attendance-table">
          <thead>
            <tr>
              <th>Sr.No.</th>
              <th>Employee Name</th>
              {days.map((day) => {
                const isWeekend = getWeekdayClass(day);
                return (
                  <th key={day} className={isWeekend ? "bg-light" : ""}>
                    {day}
                  </th>
                );
              })}
              <th>Leave</th> {/* ✅ New column */}
            </tr>
          </thead>
          <tbody>
            {paginatedEmployees.map((employee, idx) => (
              <tr key={idx}>
                <td>{startIndex + idx + 1}</td>
                <td>{employee.name}</td>
                {employee.attendance.map((status, dayIdx) => (
                  <td
                    key={dayIdx}
                    className={
                      status === "W"
                        ? "danger_week"
                        : status === "P"
                        ? "success_week"
                        : status === "A"
                        ? "absent_week"
                        : ""
                    }
                  >
                    {status || "-"}
                  </td>
                ))}
                <td>
                  <strong>
                    {employee.attendance.filter((day) => day === "A").length}
                  </strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* No data message */}
      {(!attendanceData || attendanceData.length === 0) && !isLoading && (
        <div className="text-center my-4">
          <p>No attendance data available for the selected period.</p>
        </div>
      )}

      <div className="d-flex justify-content-between mt-3">
        <button
          className="btn btn-secondary"
          disabled={currentPage === 0 || isLoading}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        <div>
          {/* Page number buttons */}
          {totalPages > 1 && (
            <div className="btn-group" role="group">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum = i;
                if (totalPages > 5) {
                  if (currentPage < 3) {
                    pageNum = i;
                  } else if (currentPage > totalPages - 3) {
                    pageNum = totalPages - 5 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                }

                if (pageNum >= 0 && pageNum < totalPages) {
                  return (
                    <button
                      key={pageNum}
                      className={`btn ${
                        currentPage === pageNum
                          ? "btn-primary"
                          : "btn-outline-primary"
                      }`}
                      onClick={() => setCurrentPage(pageNum)}
                      disabled={isLoading}
                    >
                      {pageNum + 1}
                    </button>
                  );
                }
                return null;
              })}
            </div>
          )}
        </div>

        <button
          className="btn btn-secondary"
          disabled={
            currentPage >= totalPages - 1 || totalPages === 0 || isLoading
          }
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AttendancePortal;
