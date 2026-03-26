import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHolidays, deleteHoliday } from '../../redux/slice/holiday/holiday.Slice';
import './HolidayTable.css';
import { notify } from '../../utils/utils';
import Modal from '../Modal/Modal';
import CreateHoliday from '../../CreateMemeber/CreateHoliday';

const HolidayTable = () => {
  const dispatch = useDispatch();
  const { holidays = [], loading, error } = useSelector((state) => state.holiday); // ✅ Make sure store key is "holiday"
  const [showForm, setShowForm] = useState(false);
  const [editholiday, setEditHoliday] = useState(null);

  useEffect(() => {
    dispatch(fetchHolidays());
  }, [dispatch]);

  const handleAdd = () => {
    setEditHoliday(null);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditHoliday(null);
  };

  const handleEdit = (holiday) => {
    setEditHoliday(holiday);
    setShowForm(true);
  };

  const handleDelete = async (HolidayName) => {
    const confirmDelete = window.confirm('Are you sure to delete this holiday?');
    if (confirmDelete) {
      try {
        await dispatch(deleteHoliday({ HolidayName }));
        notify('success', 'Holiday Deleted Successfully');
        dispatch(fetchHolidays());
      } catch (error) {
        notify('error', 'Failed to delete');
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Loading holiday data...</p>
      </div>
    );
  }

  return (
    <div className="holiday-dashboard" style={{    background: "none"}}>
      <div className="dashboard-header">
        <h3>Holiday Record</h3>
        <button className="add-holiday-btn" onClick={handleAdd}>
          Add Holiday
        </button>
      </div>

      {showForm && (
        <Modal onClose={handleClose}>
          <CreateHoliday
            onClose={handleClose}
            editData={editholiday}
            onSuccess={() => dispatch(fetchHolidays())}
          />
        </Modal>
      )}

      {Array.isArray(holidays) && holidays.length === 0 ? (
        <div className="empty-state">
          <h4>No holidays found</h4>
          <p>Start by adding a new holiday to the system.</p>
        </div>
      ) : (
        <div className="table-container">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Date</th>
                  <th>Holiday Name</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((holiday, index) => (
                  <tr key={holiday.Date}>
                    <td>{index + 1}</td>
                    <td>{holiday.Date}</td>
                    <td>{holiday.HolidayName}</td>
                    <td>
                      <div className="action-buttons">
                        {/* <button className="btn btn-edit" onClick={() => handleEdit(holiday)}>
                          Edit
                        </button> */}
                        <button className="btn btn-delete" onClick={() => handleDelete(holiday.HolidayName)}>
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

export default HolidayTable;
