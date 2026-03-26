const db = require("../models");
const managerModel = db.managerModel;

const addManager = async (req, res) => {
  try {
    // all fields required
    const { name, email, designation, organization } = req.body;
    if (!name || !email || !designation || !organization) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if a manager with the given email already exists
    const existingManager = await managerModel.findOne({ where: { email } });
    if (existingManager) {
      return res
        .status(400)
        .json({ message: "Manager with the given email already exists" });
    }

    // Create a new manager document
    const manager = await managerModel.create({
      name,
      email,
      designation,
      organization,
    });

    res.status(201).json({ message: "Manager Added Successfully", manager });
  } catch (err) {
    // Log the error for debugging purposes
    console.error(err);
    res.status(500).json({ message: "Failed" });
  }
};
// const deleteManager = async (req, res) =>{
//     try{
//         const getManager=await managerModel.findAll({
//             attributes:['email']

//         });
//         if(getManager.length==0){
//             return res.status(401).json({message:"Not Found"})
//         }
//         return res.status(200).json({status:true,data:getManager,message:"Data found"})

//     }
//     catch(err){
//         return res.status(500).json({message:error.message})

//     }
// }
const deleteManager = async (req, res) => {
  try {
    const { email } = req.body; // or req.params.email

    const deleteCondition = { where: { email: email.trim() } };

    const deletedManager1 = await managerModel.destroy(deleteCondition);
    if (deletedManager1 === 0) {
      return res.status(404).json({ message: "Manager not found" });
    }
    return res.status(200).json({ message: "Manager deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
const fetchManager = async (req, res) => {
  try {
    const getmanager = await managerModel.findAll({
      attributes: ["id", "name", "email", "designation", "organization"],
    });
    if (getmanager.length == 0) {
      return res.status(200).json({ message: "Not Found", data: [] });
    }
    return res
      .status(200)
      .send({
        status: true,
        data: getmanager,
        message: "data found successfuly",
      });
  } catch (err) {
    return res.status(500).json({ message: error.message });
  }
};

const editManager = async (req, res) => {
  try {
    const { id, name, email, designation, organization } = req.body;

    // Validate required fields
    if (!id || !name || !email || !designation || !organization) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if the manager with the given ID exists
    const manager = await managerModel.findByPk(id);
    if (!manager) {
      return res.status(404).json({ message: "Manager not found" });
    }

    // If email is changed, ensure it's not already used by another manager
    if (manager.email !== email) {
      const existingManager = await managerModel.findOne({
        where: { email },
      });

      if (existingManager && existingManager.id !== id) {
        return res
          .status(400)
          .json({ message: "Email already in use by another manager" });
      }
    }

    // Update the manager
    await manager.update({
      name,
      email,
      designation,
      organization,
    });

    return res
      .status(200)
      .json({ message: "Manager updated successfully", manager });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addManager,
  deleteManager,
  fetchManager,
  editManager,
};
