import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Dashboards/Dashboard.css';
import { useDispatch, useSelector } from "react-redux";
import { logoutAction } from "../../redux/slice/auth/logout.Slice";
import { useNavigate } from "react-router-dom";
import { notify } from '../../utils/utils';

import EmployeeTable from '../Tables/EmployeeTable';
import VendorTable from '../Tables/VendorTable';
import ManagerTable from '../Tables/ManagerTable';
import HolidayTable from '../Tables/HolidayTable';
import AttendanceTable from '../Tables/AttendanceTable';
import ProjectTable from '../Tables/ProjectTable';
import { attendanceAction } from '../../redux/slice/Attendance/attendance.Slice';
import MPRList from '../Tables/MPRList';
import MiscAttendance from '../Tables/MiscAttendance';
import WorkOrderTable from '../Tables/workorderTable';
import BillsTable from '../Tables/BillsTable';
import WorkorderLineItemsTable from '../Tables/workorderLineItemsTable';

import { FaUserTie, FaUsers, FaProjectDiagram, FaCalendarCheck, FaClipboardList } from "react-icons/fa";
import { authenticate_userAction } from '../../redux/slice/auth/authenticateSlice';

const groupedTabs = {
  Dashboard:[ { key: 'dashboard', label: 'Dashboard', icon: 'bi-speedometer2' }],
  Management: [
    { key: 'employees', label: 'Employees', icon: 'bi-people' },
    { key: 'manager', label: 'Manager Master', icon: 'bi-person-badge' },
    { key: 'vendor', label: 'Vendor', icon: 'bi-briefcase' },
    { key:'workorder',label:'workorder',icon: 'bi-briefcase' },
    { key:'workorderLineItems',label:'workorderLineItems',icon: 'bi-briefcase' }
  ],
  Attendance: [
    { key: 'attendance', label: 'Attendance', icon: 'bi-calendar-check' },
    { key: 'Miscellenous', label: 'Miscellaneous Attendance', icon: 'bi-calendar2-check' },
    { key: 'holidays', label: 'Holidays Master', icon: 'bi-calendar2-event' },
  ],
  Reports: [
    { key: 'projects', label: 'Projects', icon: 'bi-collection' },
    { key: 'MPR', label: 'Progress Report', icon: 'bi-clipboard-data' },
  ],
  Bills:[ { key:"Bills",label:"Bills",icon:"bi bi-receipt"} ]
};

const dashboardButtons = [
  { key: 'projects', label: 'Projects', icon: <FaProjectDiagram />, color: '#007bff' },
  { key: 'employees', label: 'Employees', icon: <FaUsers />, color: '#28a745' },
  { key: 'manager', label: 'Manager', icon: <FaUserTie />, color: '#ffc107' },
  { key: 'vendor', label: 'Vendor', icon: <FaClipboardList />, color: '#20c997' },
  { key: 'holidays', label: 'Holidays', icon: <FaCalendarCheck />, color: '#dc3545' },
  { key: 'attendance', label: 'Attendance', icon: <FaCalendarCheck />, color: '#0dcaf0' },
  { key: 'MPR', label: 'Progress Report', icon: <FaClipboardList />, color: '#6610f2' },
  { key: 'Miscellenous', label: 'Miscellaneous Attendance', icon: <FaClipboardList />, color: '#fd7e14' },
  { key:"Bills",label:"Bills", icon: <FaClipboardList/>, color: '#343a40'},
  { key:"workorder",label:"workorder", icon: <FaClipboardList/>, color: '#084631'},
  { key:"workorderLineItems",label:"workorderLineItems", icon: <FaClipboardList/>, color: '#6f42c1'},
];

const tabColors = {
  dashboard: "#6c757d",
  projects: "#007bff",
  employees: "#28a745",
  manager: "#ffc107",
  vendor: "#20c997",
  holidays: "#dc3545",
  attendance: "#0dcaf0",
  MPR: "#6610f2",
  Miscellenous: "#fd7e14",
  Bills: "#343a40",
  workorder: "#084631",
  workorderLineItems: "#6f42c1"
};

const DashboardHR = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMonth, setIsMonth] = useState(0);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const token = localStorage.getItem("token") || "";
  const [name, setName] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser?.data?.name) {
          setName(parsedUser.data.name);
        }
      } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
      }
    }
  }, []);

  useEffect(() => {
    dispatch(attendanceAction({ monthId: isMonth, year: selectedYear }));
  }, [isMonth, dispatch]);

  const { attendanceData } = useSelector((state) => state.attendancesDataSlice);

  const handleLogout = () => {
    const token = localStorage.getItem("token");
    dispatch(logoutAction(token)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        localStorage.removeItem("token");
        navigate("/");
      }
    });
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/");
    }
  }, []);

  useEffect(() => {
    dispatch(authenticate_userAction(token));
  }, [activeTab]);

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      return (
        <>
        {/* Sidebar Toggle Button */}
          <div className="mb-4 d-flex flex-wrap gap-2">
            <button
            className="btn btn-outline-dark me-3"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <i className="bi bi-list"></i>
          </button>
            <button id="create" className="btn btn-outline-primary" onClick={() => window.location.href = '/CreateUser'}>
              <i className="bi bi-person-plus me-1"></i> Create User
            </button>
          </div>
          <div className="row g-4">
            {dashboardButtons.map(btn => {
              const color = tabColors[btn.key] || "#999999";
              return (
                <div className="col-md-4 col-sm-6" key={btn.key}>
                  <div
                    className="card dashboard-card text-white"
                    style={{
                      backgroundColor: color + "b3",
                      backdropFilter: "blur(4px)",
                      WebkitBackdropFilter: "blur(4px)",
                       borderRadius: "50%",   // makes it circular
    width: "80%",        // fixed width
    height: "150px",  
                      boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                      cursor: "pointer",
                    }}
                    onClick={() => setActiveTab(btn.key)}
                  >
                    <div className="card-body d-flex flex-column align-items-center justify-content-center">
                      <div className="fs-1">{btn.icon}</div>
                      <h5 className="mt-2">{btn.label}</h5>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      );
    }

    switch (activeTab) {
      case 'employees': return <EmployeeTable />;
      case 'vendor': return <VendorTable />;
      case 'manager': return <ManagerTable />;
      case 'projects': return <ProjectTable />;
      case 'holidays': return <HolidayTable />;
      case 'attendance': return <AttendanceTable attendanceData={attendanceData} isMonth={isMonth} setIsMonth={setIsMonth} selectedYear={selectedYear} setSelectedYear={setSelectedYear} />;
      case 'MPR': return <MPRList />;
      case 'Miscellenous': return <MiscAttendance />;
      case 'workorder': return <WorkOrderTable />;
      case 'Bills': return <BillsTable />;
      case 'workorderLineItems': return <WorkorderLineItemsTable />;
      default: return null;
    }
  };

  return (
    <>
      {/* Header */}
      <header className="main-header d-flex align-items-center justify-content-between px-4 py-3 bg-info-subtle">
        <div className="d-flex align-items-center">
          
          
          <div className="sidebar-logo p-3 mb-4 d-flex align-items-center">
            <img alt="Ministry logo" className="gov-logo" src="MoD.jpeg" style={{ width: "131px", marginRight: "8px" }} />
            <div>
              <span className="sidebar-title">DEPT OF DEFENCE PRODUCTION</span><br />
              <span className="sidebar-sub text-muted small">GOVT OF INDIA</span>
            </div>
          </div>
        </div>

        <div className="d-flex align-items-center">
          <h2 className="mb-0 fw-bold">DPIT Information System</h2>
        </div>
        <div className="text-end" style={{display:"flex"}}>
          {/* <h2>Welcome, {name}</h2> */}
          <button className="btn btn-sm btn-danger mt-2"onClick={handleLogout}><h2 style={{fontSize:"medium"}}>Logout, {name}</h2></button>
        </div>
      </header>

      {/* Layout */}
      <div className="d-flex dashboard-root">
        {/* Sidebar */}
        <aside className={`sidebar shadow-sm ${isSidebarOpen ? 'open' : 'closed'}`}>
          <ul className="nav flex-column" style={{ marginTop: "64%" }}>
            {Object.entries(groupedTabs).map(([group, tabItems]) => (
              <React.Fragment key={group}>
                <li className="nav-item mt-2 ms-2 fw-bold text-uppercase text-secondary small">{group}</li>
                {tabItems.map(tab => (
                  <li className="nav-item mb-2" key={tab.key}>
                    <button
                      className={`nav-link sidebar-tab d-flex align-items-center ${activeTab === tab.key ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.key)}
                    >
                      <i className={`bi me-2 ${tab.icon}`}></i> {tab.label}
                    </button>
                  </li>
                ))}
              </React.Fragment>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <div className="main-content flex-grow-1" style={{ backgroundImage: "url('image.jpg')" ,backgroundSize: "100% 100% "}}>
          <main className="p-4" style={{ marginTop: "12%" }}>
            {renderContent()}
          </main>
        </div>
      </div>
    </>
  );
};

export default DashboardHR;
