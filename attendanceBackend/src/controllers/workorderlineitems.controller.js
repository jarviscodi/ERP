const db=require("../models");
const workorderLineItemsModel=db.workorderLineItemsModel;

const getAllWorkOrdersdetails = async (req, res) => {
  console.log("Incoming request body of workorder:", req.body);
  try {
    const workOrders = await db.workorderModel.findAll({});
    res.status(200).json({ workOrders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
const getAllLineItems=async (req,res)=>{
  try{
    const lineItems=await workorderLineItemsModel.findOne({
      attributes:["endingDates"]});
    res.status(200).json({lineItems});

  }
  catch(err){
    res.status(400).json(message=err.message);

  }
}
// Save or update a work order line item
const saveWorkorderLineItem = async (req, res) => {
  try {
    const {
      Names,
      WorkOrderNumber,
      work_order_start_date,
      joining_date,
      endingDates,
      work_order_end_date
    } = req.body;

    if (!WorkOrderNumber) {
      return res.status(400).json({ message: "WorkOrderNumber is required" });
    }

    // Check if record exists
    const existing = await workorderLineItemsModel.findOne({ where: { WorkOrderNumber } });

    if (existing) {
      // Update existing record
      await existing.update({
        Names,
        work_order_start_date,
        joining_date,
        endingDates,
        work_order_end_date
      });
      return res.status(200).json({ message: "Work order updated successfully" });
    } else {
      // Create new record
      await workorderLineItemsModel.create({
        Names,
        WorkOrderNumber,
        work_order_start_date,
        joining_date,
        endingDates,
        work_order_end_date
      });
      return res.status(201).json({ message: "Work order created successfully" });
    }

  } catch (error) {
    console.error("Error saving work order line item:", error);
    return res.status(500).json({ message: error.message });
  }
};
const deteleWorkOrderLineItems =async(req,res)=>{
  try{
    const{WorkOrderNumber}=req.params;
    if(!WorkOrderNumber){
      return res.status(400).json({ message:"workOrderNumber required"});
    }
    const deleted = await workorderLineItemsModel.destroy({
      where:{WorkOrderNumber}
    });
    if(deleted==0){
      return res.status(402).json({message:"workorder not found"})

      
    }
    return res.status(200).json({message:"Workorder Deleted Successfully"})
  }
  catch(err){
    return res. status.json({message:err.message})

  }
};
module.exports={
    getAllWorkOrdersdetails,
    saveWorkorderLineItem,
    getAllLineItems,
    deteleWorkOrderLineItems
}