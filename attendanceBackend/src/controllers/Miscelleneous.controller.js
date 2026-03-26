const { where, fn, col, Op } = require("sequelize");
const db = require("../models");

// Controller to get list of workers for dropdown
const miscList = async (req, res) => {
  try {
    const workers = await db.WorkerModel.findAll({
      attributes: ["attendance_id", "Name"], // Only needed fields for dropdown
    });

    return res.status(200).json({
      status: true,
      data: workers,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const Miscellaneous = db.miscellaneous;

const addMiscAttendance = async (req, res) => {
  try {
    const { workerId, Date, Reason } = req.body;

    if (!workerId || !Date || !Reason) {
      return res
        .status(400)
        .json({ status: false, message: "All fields are required" });
    }

    const newEntry = await Miscellaneous.create({ workerId, Date, Reason });

   const updatePresentStatus = await db.attendance1.update(
  { present_type: "P",intime:"9:00",outtime:"17:30" },
  {
    where: {
      Attendance_ID: workerId,
      [Op.and]: [
        where(fn("date", col("date")), Date)
      ]
    }
  }
);

    return res.status(200).json({ status: true, message:"Addentance updated successfully" });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

module.exports = {
  miscList,
  addMiscAttendance,
};
