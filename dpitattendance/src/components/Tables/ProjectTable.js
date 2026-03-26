import React, { useEffect, useState } from "react";
import axios from "axios";
import Modal from "../Modal/Modal";
import CreateProject from "../../CreateMemeber/CreateProject";
import { notify } from "../../utils/utils";
import "./ProjectTable.css";
import { useDispatch } from "react-redux";
import { fetchProjects, deleteProject } from "../../redux/slice/project/project.Slice";

const ProjectTable = () => {
  const dispatch = useDispatch();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchProjectsData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/project/getProject`);
      setProjects(res.data.projects || []);
    } catch (error) {
      console.error("Failed to fetch projects", error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectsData();
  }, []);

  const handleAdd = () => setShowForm(true);
  const handleClose = () => setShowForm(false);

  const handleEdit = (id) => {
    alert(`Edit project with ID: ${id}`);
  };

  const handleDelete = async (ProjectID) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this project?");
    if (confirmDelete) {
      try {
        await dispatch(deleteProject({ ProjectID })).unwrap();
        notify("success", "Project deleted successfully");
        fetchProjectsData();
      } catch (err) {
        notify("error", "Failed to delete");
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-4">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* <div className="d-flex justify-content-between align-items-center mb-3"> */}
       <div class="dashboard-header">
        <h4>Project Records</h4>
        <button className="btn btn-primary" onClick={handleAdd}>
          Add New Project
        </button>
        </div>
    

      {showForm && (
        <Modal onClose={handleClose}>
          <CreateProject onClose={handleClose} onSuccess={fetchProjectsData} />
        </Modal>
      )}

      {projects.length === 0 ? (
        <div className="alert alert-warning">No projects found. Add one to get started.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>S.No.</th>
                <th>ProjectID</th>
                <th>Project Name</th>
             
                {/* <th>Work Order No</th> */}
                <th>Budget</th>
                <th>Project Manager</th>
                <th>Allowed Leave</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((proj, index) => (
                <tr key={proj.ProjectID}>
                  <td>{index + 1}</td>
                  <td>{proj.ProjectID}</td>
                  <td>{proj.ProjectName}</td>
                  {/* <td>{proj.VendorName}</td> */}
                  {/* <td>{proj.WorkOrderNo}</td> */}
                  <td>{proj.Budget}</td>
                  <td>{proj.ManagerId}</td>
                  <td>{proj.AllowedLeave}</td>
                  <td className="btn-edit">
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(proj.ProjectID)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(proj.ProjectID)}>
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

export default ProjectTable;
