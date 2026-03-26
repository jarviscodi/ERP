import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './BillsTable.css';

const BillsTable = () => {
  const [projects, setProjects] = useState([]);
  const [workorders, setWorkOrders] = useState([]);
  const [selectedProjectID, setSelectedProjectID] = useState('');
  const [selectedWorkOrder, setSelectedWorkOrder] = useState(null);

  const [invoiceNumbers, setInvoiceNumbers] = useState({});
  const [nicsi, setNicsi] = useState({});
  const [payments, setPayments] = useState({});
   const [UTR_details, setUTR_details] = useState({});

  const [savingStatus, setSavingStatus] = useState({});
  const [confirmedFields, setConfirmedFields] = useState({});

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_BASE_URL}/Bills/projects`)
      .then(res => setProjects(res.data.projects))
      .catch(err => console.error('Projects fetch error:', err));

    axios.get(`${process.env.REACT_APP_BASE_URL}/Bills/workorders`)
      .then(res => setWorkOrders(res.data.workOrders))
      .catch(err => console.error('WorkOrders fetch error:', err));
  }, []);

  const getMonthsBetween = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const months = [];

    startDate.setDate(1);
    endDate.setDate(1);

    while (startDate <= endDate) {
      const month = startDate.toLocaleString('default', { month: 'short', year: 'numeric' });
      months.push(month);
      startDate.setMonth(startDate.getMonth() + 1);
    }

    return months;
  };

  const handleInvoiceChange = (month, value) => {
    setInvoiceNumbers(prev => ({
      ...prev,
      [month]: value
    }));
  };

  const handlePayments = (month, value) => {
    setPayments(prev => ({
      ...prev,
      [month]: value
    }));
  };

  const handleNicsi = (month, value) => {
    setNicsi(prev => ({
      ...prev,
      [month]: value
    }));
  };
  
    const handleUTR = (month, value) => {
    setUTR_details(prev => ({
      ...prev,
      [month]: value
    }));
  };

  const handleWorkOrderChange = async (workOrderNumber) => {
    if (!selectedProjectID) {
      alert("Please select a project first.");
      return;
    }

    const selected = workorders.find(w => w.WorkOrderNumber === workOrderNumber);
    setSelectedWorkOrder(selected);

    setInvoiceNumbers({});
    setPayments({});
    setNicsi({});
    setUTR_details({});
    setSavingStatus({});
    setConfirmedFields({});

    try {
      const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/Bills/getInvoices`, {
        params: {
          ProjectID: selectedProjectID,
          WorkOrderNumber: workOrderNumber
        }
      });

      const data = res.data.data;

      const invoiceData = {};
      const paymentData = {};
      const nicsiData = {};
      const UTR_detailsData={};
      const confirmed = {};

      Object.entries(data).forEach(([month, values]) => {
        invoiceData[month] = values.InvoiceNumber;
        paymentData[month] = values.Payment;
        nicsiData[month] = values.NICSI;
         UTR_detailsData[month] = values.UTR_details;
        confirmed[month] = true;
      });

      setInvoiceNumbers(invoiceData);
      setPayments(paymentData);
      setNicsi(nicsiData);
      setUTR_details(UTR_detailsData)
      setConfirmedFields(confirmed);
    } catch (err) {
      console.error('Error fetching invoice data:', err);
    }
  };

  const handleConfirmField = async (month, field) => {
  if (!window.confirm(`Are you sure you want to save ${field} for ${month}?`)) return;

  // Create a copy of current row values
  const dataToSend = {
    ProjectID: selectedProjectID,
    WorkOrderNumber: selectedWorkOrder.WorkOrderNumber,
    Month: month,
    InvoiceNumber: invoiceNumbers[month] || null,
    Payment: payments[month] || null,
    NICSI: nicsi[month] || null,
    UTR_details: UTR_details[month] || null
  };

  setSavingStatus(prev => ({ ...prev, [month]: `Saving ${field}...` }));

  try {
    await axios.post(`${process.env.REACT_APP_BASE_URL}/Bills/saveInvoice`, dataToSend);

    setSavingStatus(prev => ({ ...prev, [month]: `${field} saved ✅` }));
    setConfirmedFields(prev => ({ ...prev, [month]: true }));

    setTimeout(() => {
      setSavingStatus(prev => ({ ...prev, [month]: "" }));
    }, 2000);
  } catch (err) {
    console.error("Save failed", err);
    setSavingStatus(prev => ({ ...prev, [month]: `${field} error ❌` }));
  }
};


  return (
    <div style={{ padding: '20px' }}>
      <h2>Project & Work Order Billing</h2>

      <div style={{ marginBottom: '15px' }}>
        <label>Select Project ID: </label>
        
        <select
        className='form-select'
          value={selectedProjectID}
          onChange={(e) => setSelectedProjectID(e.target.value)}
        >
          <option value="">-- Select Project --</option>
          {projects.map(project => (
            <option key={project.ProjectID} value={project.ProjectID}>
              {project.ProjectID}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label>Select Work Order No: </label>
        <select
        className='form-select'
          onChange={(e) => handleWorkOrderChange(e.target.value)}
          value={selectedWorkOrder?.WorkOrderNumber || ''}
          disabled={!selectedProjectID}
        >
          <option value="">-- Select Work Order --</option>
          {workorders.map(work => (
            <option key={work.WorkOrderNumber} value={work.WorkOrderNumber}>
              {work.WorkOrderNumber}
            </option>
          ))}
        </select>
      </div>

      {selectedProjectID && selectedWorkOrder && (
        <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
          
          <thead>
            
            <tr>
              
              <th>Project ID</th>
              <th>Work Order No</th>
              <th>Month</th>
              <th>Invoice Number</th>
              <th>Payment</th>
              <th>NICSI Bill</th>
              <th>UTR_details</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            
            {getMonthsBetween(selectedWorkOrder.work_order_start_date, selectedWorkOrder.work_order_end_date).map(month => (
              <tr key={month}>
                <td>{selectedProjectID}</td>
                <td>{selectedWorkOrder.WorkOrderNumber}</td>
                <td>{month}</td>

                {/* Invoice */}
                <td>
                  <input
                    type="number"
                    value={invoiceNumbers[month] || ''}
                    onChange={(e) => handleInvoiceChange(month, e.target.value)}
                  />
                  <button onClick={() => handleConfirmField(month, 'InvoiceNumber')}>Confirm</button>
                </td>

                {/* Payment */}
                <td>
                  <input
                    type="number"
                    value={payments[month] || ''}
                    onChange={(e) => handlePayments(month, e.target.value)}
                  />
                  <button onClick={() => handleConfirmField(month, 'Payment')}>Confirm</button>
                </td>

                {/* NICSI */}
                <td>
                  <input
                    type="number"
                    value={nicsi[month] || ''}
                    onChange={(e) => handleNicsi(month, e.target.value)}
                  />
                  <button onClick={() => handleConfirmField(month, 'NICSI')}>Confirm</button>
                </td>

                {/* UTR */}
                <td>
                  <input
                    type="number"
                    value={UTR_details[month] || ''}
                    onChange={(e) => handleUTR(month, e.target.value)}
                  />
                  <button onClick={() => handleConfirmField(month, 'UTR_details')}>Confirm</button>
                </td>

                <td>
                  {savingStatus[month] || ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BillsTable;
