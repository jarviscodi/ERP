import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addworkorder as createWorkOrder } from '../redux/slice/workorder/workorder.Slice';
import { notify } from '../utils/utils';
import axios from 'axios';

const CreateWorkOrder = ({ onClose, editData, onSuccess }) => {
  const dispatch = useDispatch();
  const userStr = localStorage.getItem("user") && JSON.parse(localStorage.getItem("user"));
  const token = userStr?.data?.accessToken;
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    WorkOrderNumber: editData?.WorkOrderNumber || '',
    ProjectID:editData?.ProjectID||"",
    work_order_start_date: editData?.work_order_start_date || '',
    work_order_end_date: editData?.work_order_end_date || ''
  });


    useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/project/getProject`) // Adjust API path as needed
      .then((res) => {
        if (res.status === 200) {
          setProjects(res.data.projects);
        }
      })
      .catch((err) => {
        console.error("Error fetching projects", err);
      });

    
  }, []);
  console.log(projects,"projects");
  

  const handleSubmit = async () => {
    const { WorkOrderNumber, work_order_start_date, work_order_end_date } = form;

    if (!WorkOrderNumber || !work_order_start_date || !work_order_end_date) {
      notify('error', 'All fields are required');
      return;
    }

    

    try {
      await dispatch(createWorkOrder({ workorderData: form, token }));
      notify('success', 'Work Order created successfully');
      onSuccess();
      onClose();
    } catch (error) {
      notify('error', 'Failed to create Work Order');
    }
  };

  return (
    <div>
      <h3>{editData ? 'Edit Work Order' : 'Add Work Order'}</h3>
      
      <div style={{ marginBottom: '10px' }}>
        <label>Work Order Number:</label>
        <input
        className='form-control'
          type="text"
          value={form.WorkOrderNumber}
          onChange={(e) => setForm({ ...form, WorkOrderNumber: e.target.value })}
        />
      </div>

       <div style={{ marginBottom: '10px' }}>
        <label>Project Number:</label>
        <select
        className='form-select'
          type="text"
          value={form.ProjectID}
          onChange={(e) => setForm({ ...form, ProjectID: e.target.value })}
          >
            <option selected>Select Project Number</option>
{        projects.map((data,i)=>(
<option value={data.ProjectID}>{data.ProjectID}</option>
))    }
           
        </select>
      </div>
      
      <div style={{ marginBottom: '10px' }}>
        <label>Start Date:</label>
        <input
        className='form-select'
          type="date"
          value={form.work_order_start_date}
          onChange={(e) => setForm({ ...form, work_order_start_date: e.target.value })}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>End Date:</label>
        <input
        className='form-select'
          type="date"
          value={form.work_order_end_date}
          onChange={(e) => setForm({ ...form, work_order_end_date: e.target.value })}
        />
      </div>

      <button onClick={handleSubmit}>Save</button>
    </div>
  );
};

export default CreateWorkOrder;
