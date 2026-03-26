import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addHoliday } from '../redux/slice/holiday/holiday.Slice';
import { notify } from '../utils/utils';

const CreateHoliday = ({ onClose, editData, onSuccess }) => {
  const dispatch = useDispatch();
 const userStr = localStorage.getItem("user")&&JSON.parse(localStorage.getItem("user"));
 
 
   const getToken=userStr.data.accessToken
  //  console.log(getToken);
  const [form, setForm] = useState({
    Date: editData?.Date || '',
    HolidayName: editData?.HolidayName || ''
  });

  const handleSubmit = async () => {
    if (!form.Date || !form.HolidayName) {
      notify('error', 'Both fields are required');
      return;
    }

    try {
      await dispatch(addHoliday({holidayData:form,token:getToken}));
      notify('success', 'Holiday added successfully');
      onSuccess();
      onClose();
    } catch (error) {
      notify('error', 'Failed to add holiday');
    }
  };

  return (
    <div>
      <h3>{editData ? 'Edit Holiday' : 'Add Holiday'}</h3>
      <div style={{ marginBottom: '10px' }}>
        <label>Date:</label>
        <input
          type="date"
          value={form.Date}
          onChange={(e) => setForm({ ...form, Date: e.target.value })}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Holiday Name:</label>
        <input
          type="text"
          value={form.HolidayName}
          onChange={(e) => setForm({ ...form, HolidayName: e.target.value })}
        />
      </div>
      <button onClick={handleSubmit}>Save</button>
    </div>
  );
};

export default CreateHoliday;
