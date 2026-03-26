const db = require("../models");
const workorderModel = db.workorderModel;
const moment=require("moment")

// Create a new Work Order
const createWorkOrder = async (req, res) => {
  try {
    const { WorkOrderNumber, work_order_start_date, work_order_end_date,ProjectID } = req.body;

    // Basic validation
    if (!WorkOrderNumber || !work_order_start_date || !work_order_end_date || !ProjectID) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const newWorkOrder = await workorderModel.create({
      WorkOrderNumber,
      work_order_start_date,
      work_order_end_date,
      ProjectID
    });

    res.status(201).json({
      message: 'Work Order created successfully',
      workOrder: newWorkOrder
    });

  } catch (error) {
    console.error('Error creating work order:', error);
    res.status(500).json({ message: error.message });
  }
};

const getAllWorkOrders = async (req, res) => {
  try {
    const workOrders = await workorderModel.findAll();

    res.status(200).json({
      message: 'Work Orders fetched successfully',
      data: workOrders
    });
  } catch (error) {
    console.error('Error fetching work orders:', error);
    res.status(500).json({ message: error.message });
  }
};

const getDateByWorkNum = async (req, res) => {
  try {
    const { WorkOrderNumber } = req.params;
    if(!WorkOrderNumber){
return res.status(400).send({status:false,message:"Select work worder number"})
    }
    const workOrders = await workorderModel.findOne({
        where: {
            WorkOrderNumber:WorkOrderNumber
        }
    });
    

    if(!workOrders){
        return res.status(400).json({ message: 'Work Order not found.' });
    }

    const result={
        work_order_start_date:moment(workOrders.work_order_start_date,"YYYY-MM-DD").format("YYYY-MM-DD"),
        work_order_end_date:moment(workOrders.work_order_end_date,"YYYY-MM-DD").format("YYYY-MM-DD"),



    }

    res.status(200).json({
      message: 'Work Orders fetched successfully',
      data: result
    });
  } catch (error) {
    console.error('Error fetching work orders:', error);
    res.status(500).json({ message: error.message });
  }
};
const deleteWorkorder = async (req, res) => {
  try {
    const { WorkOrderNumber } = req.query;

    if (!WorkOrderNumber) {
      return res.status(400).json({ message: "WorkOrderNumber is required" });
    }

    const deleted = await workorderModel.destroy({
      where: { WorkOrderNumber }
    });
    if (deleted === 0) {
      return res.status(404).json({ message: "Workorder not found" });
    }

    

    return res.status(200).json({ message: "Workorder deleted successfully" });
    
  } catch (err) {
    console.error("Error deleting workorder:", err);
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createWorkOrder,
  getAllWorkOrders,
  getDateByWorkNum,
  deleteWorkorder
};
