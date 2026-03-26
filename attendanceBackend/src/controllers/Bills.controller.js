const db = require("../models");
// const Project = require('../models/project.model');
// const WorkOrder = require('../models/workorder.model');

// Get all Projects
const getAllProjects = async (req, res) => {
  try {
    const projects = await db.projectModel.findAll({});
    res.status(200).json({ projects });
  } catch (err) {
    
    res.status(500).json({ message: err.message });
  }
};

// Get all WorkOrders
const getAllWorkOrders = async (req, res) => {
  console.log("Incoming request body of workorder:", req.body);
  try {
    const workOrders = await db.workorderModel.findAll({});
    res.status(200).json({ workOrders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};



// Save invoice to DB
const saveInvoice = async (req, res) => {
    
  const { ProjectID, WorkOrderNumber, Month, InvoiceNumber, Payment, NICSI,UTR_details } = req.body;

  try {
    // Check if record for same ProjectID, WorkOrderNumber and Month already exists
    const [invoice, created] = await db.invoiceModel.findOrCreate({
      where: { ProjectID, WorkOrderNumber, Month },
      defaults: {
        InvoiceNumber,
        Payment,
        NICSI,
        UTR_details
      }
    });

    if (!created) {
      // Update the existing one
      await invoice.update({
        InvoiceNumber,
        Payment,
        NICSI,
        UTR_details
      });
    }

    return res.status(200).json({ message: "Invoice saved successfully", data: invoice });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

const getInvoices = async (req, res) => {
  const { ProjectID, WorkOrderNumber } = req.query;
  
  

  if (!ProjectID || !WorkOrderNumber) {
    return res.status(400).json({ error: "Missing ProjectID or WorkOrderNumber" });
  }

  try {
    const records = await db.invoiceModel.findAll({
      where: {
        ProjectID,
        WorkOrderNumber
      }
    });

    // Transform results into key-value by month
    const dataByMonth = {};
    records.forEach(record => {
      dataByMonth[record.Month] = {
        InvoiceNumber: record.InvoiceNumber,
        Payment: record.Payment,
        NICSI: record.NICSI,
        UTR_details :record.UTR_details
      };
    });

    res.status(200).json({ data: dataByMonth });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports ={
  getAllProjects,
  getAllWorkOrders,
  saveInvoice,
  getInvoices

}