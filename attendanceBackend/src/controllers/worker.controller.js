const { getNameVendore } = require("../helper/helper");
const db = require("../models");
const WorkerModel = db.WorkerModel;

const addWorker = async (req, res) => {
  try {
    const {
      id,
      Name,

      Description,
      Projectdescription,
      // Vendor,
      hired_through,
      hired_through_others_detail,
      work_order_years,
      work_order_months,
      ib_verified,
      ib_success_date,
      ib_failure_reason,
      ib_submission_date,
       WorkOrderNumber,
      work_order_start_date,
      work_order_end_date,
      joining_date,
      attendance_id,
      emannelment,
      vendorId,
    } = req.body;

    // Insert data using Sequelize
    const Worker = await WorkerModel.create({
      projectId: id,
      Name,
      Description,
      Projectdescription,
      // Vendor,
      hired_through,
      hired_through_others_detail: hired_through_others_detail || null,
      ib_failure_reason: ib_failure_reason || null,
      work_order_years: parseInt(work_order_years),
      work_order_months: parseInt(work_order_months),
      ib_verified,
      ib_success_date: ib_success_date ? ib_success_date : null,
      ib_submission_date: ib_submission_date || null,
       WorkOrderNumber,
      work_order_start_date: work_order_start_date || null,
      work_order_end_date: work_order_end_date || null,
      joining_date,
      attendance_id,
      emannelment,
      vendorId,
    });

    return res.status(200).json({
      status: true,
      message: "Worker added successfully",
      Worker,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
const getWorker = async (req, res) => {
  try {
    const Worker = await WorkerModel.findAll();
    if (Worker.length == 0) {
      return res.status(200).json({ message: "Not Found", data: [] });
    }

    const result = [];

    for (let i = 0; i < Worker.length; i++) {
      result.push({
        id: Worker[i].projectId,
        Name: Worker[i].Name,
        Description: Worker[i].Description,
        Projectdescription: Worker[i].Projectdescription,
        // Vendor: Worker[i].Vendor,
        hired_through: Worker[i].hired_through,
        hired_through_others_detail: Worker[i].hired_through_others_detail,
        work_order_years: Worker[i].work_order_years,
        work_order_months: Worker[i].work_order_months,
        ib_verified: Worker[i].ib_verified,
        ib_success_date: Worker[i].ib_success_date,

        ib_failure_reason: Worker[i].ib_failure_reason,
        ib_submission_date: Worker[i].ib_submission_date,
        WorkOrderNumber: Worker[i].WorkOrderNumber,
        work_order_start_date: Worker[i].work_order_start_date,
        work_order_end_date: Worker[i].work_order_end_date,
        joining_date: Worker[i].joining_date,
        attendance_id: Worker[i].attendance_id,
        emannelment: Worker[i].emannelment,
        vendorId: await getNameVendore(Worker[i].vendorId),
      });
    }

    return res
      .status(200)
      .json({ status: 200, data: result, meessage: "data found" });
  } catch (err) {
    return res.status(500).json({});
  }
};

const editWorker = async (req, res) => {
  try {
    const {
      id,
      Name,
      Description,
      Projectdescription,
      hired_through,
      hired_through_others_detail,
      work_order_years,
      work_order_months,
      ib_verified,
      ib_success_date,
      ib_failure_reason,
      ib_submission_date,
       WorkOrderNumber,
      work_order_start_date,
      work_order_end_date,
      joining_date,
      attendance_id,
      emannelment,
      vendorId,
    } = req.body;

    if (
      !id ||
      !Name ||
      !Description ||
      !Projectdescription ||
      !hired_through ||
      !hired_through_others_detail ||
      !work_order_years ||
      !work_order_months ||
      !ib_verified ||
      !ib_success_date ||
      !ib_failure_reason ||
      !ib_submission_date ||
      !WorkOrderNumber ||
      !work_order_start_date ||
      !work_order_end_date ||
      !joining_date ||
      !attendance_id ||
      !emannelment ||
      !vendorId
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const worker = await WorkerModel.findByPk(attendance_id);
    if (!worker) {
      return res.status(400).json({ message: "Worker not found" });
    }
    if (worker.attendance_id != attendance_id) {
      const existingWorker = await WorkerModel.findOne({
        where: { attendance_id: attendance_id },
      });
      if (existingWorker && existingWorker.attendance_id !== attendance_id) {
        return res
          .status(400)
          .json({ message: "Attendance ID already in use" });
      }
    }

    // You can select which fields to update here
    // const updateFields = {
    //   Name: req.body.Name,
    //   Description: req.body.Description,
    //   Projectdescription: req.body.Projectdescription,
    //   hired_through: req.body.hired_through,
    //   hired_through_others_detail: req.body.hired_through_others_detail,
    //   work_order_years: req.body.work_order_years,
    //   work_order_months: req.body.work_order_months,
    //   ib_verified: req.body.ib_verified,
    //   ib_success_date: req.body.ib_success_date,
    //   ib_failure_reason: req.body.ib_failure_reason,
    //   ib_submission_date: req.body.ib_submission_date,
    //   work_order_start_date: req.body.work_order_start_date,
    //   joining_date: req.body.joining_date,
    //   attendance_id: req.body.attendance_id,
    //   emannelment: req.body.emannelment,
    //   vendorId: req.body.vendorId,
    // };

    // Remove undefined fields (optional)

    // Update;
    await WorkerModel.update({
      Name,
      Description,
      Projectdescription,
      hired_through,
      hired_through_others_detail,
      work_order_years,
      work_order_months,
      ib_verified,
      ib_success_date,
      ib_failure_reason,
      ib_submission_date,
       WorkOrderNumber,
      work_order_start_date,
      work_order_end_date,
      joining_date,
      attendance_id,
      emannelment,
      vendorId,
    });

    // if (affectedRows === 0) {
    //   return res
    //     .status(404)
    //     .json({ status: false, message: "Worker not found" });
    // }

    return res.status(200).json({
      status: true,
      message: "Worker updated successfully",
      data: updatedWorker,
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};
const deleteWorker = async (req, res) => {
  try {
    const { attendance_id } = req.body;
    const deleteCondition = { where: { attendance_id } };

    const deleted = await WorkerModel.destroy(deleteCondition);
    if (deleted === 0) {
      return res
        .status(404)
        .json({ status: false, message: "Worker not found" });
    }
    return res
      .status(200)
      .json({ status: true, message: "Worker deleted successfully" });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

module.exports = {
  addWorker,
  getWorker,
  editWorker,
  deleteWorker,
};
