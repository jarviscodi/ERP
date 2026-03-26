const { getManagerDetailsData } = require("../helper/helper");
const {projectModel} =require("../models");


const addProject=async(req,res)=>{
    try {
        const{ProjectID,ProjectName,VendorName,Budget,ManagerId,AllowedLeave}=req.body;
        if(!ProjectID){
            return res.status(400).json({message:'All field Required'});
        }
        // const existiningProject=await projectModel.findOne({where:{WorkOrderNo}});
        // if(existiningProject){
        //     return res.status(400).json({message:'WorkOder Number already listed'});
        // }
        
        const newProject=await projectModel.create({ProjectID,ProjectName,VendorId:parseInt(VendorName),Budget,ManagerId,AllowedLeave});
        return res.status(200).json({message:'Project added successfully',project:newProject});
    } catch (error) {
        return res.status(500).json({message:error.message});
        
    }
   
}
// const fetchProject = async (req, res) => {
//   try {
//     const projects = await projectModel.findAll({
      
//     });
//     return res.status(200).json({ message: "Data fetched successfully", projects });
     
    
     
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };
const fetchProject = async (req, res) => {
  try {
    const projects = await projectModel.findAll({
      attributes: [
        "ProjectID",
        "ProjectName",
        "Budget",
        "ManagerId",
        "AllowedLeave",
        "VendorId",
        "createdAt",
        "updatedAt"
      ]
    });

    let projectData = [];

    // Explicitly map each attribute with for loop
    for (let i = 0; i < projects.length; i++) {
      let proj = projects[i];
      let managerName = await getManagerDetailsData(proj.ManagerId); // ✅ await here

      projectData.push({
        ProjectID: proj.ProjectID,
        ProjectName: proj.ProjectName,
        Budget: proj.Budget,
        ManagerId: managerName, // ✅ now contains name string
        AllowedLeave: proj.AllowedLeave,
        VendorId: proj.VendorId,
        createdAt: proj.createdAt,
        updatedAt: proj.updatedAt
      });
    }

    return res.status(200).json({
      message: "Data fetched successfully",
      projects: projectData
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
const deleteProject = async (req, res) => {
  try {
    const { ProjectID } = req.body;
    if (!ProjectID) {
      return res.status(400).json({ message: "ProjectID is required" });
    }

    const project = await projectModel.findOne({ where: { ProjectID } });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    await project.destroy();
    return res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
const updateProject = async (req, res) => {
  try {
    const { id } = req.params; // WorkOrderNo passed in URL
    const {
      ProjectName,
      VendorName,
      Budget,
      ManagerId,
      AllowedLeave,
    } = req.body;

    const project = await projectModel.findOne({ where: { WorkOrderNo: id } });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Update the fields
    project.ProjectName = ProjectName || project.ProjectName;
    project.VendorName = VendorName || project.VendorName;
    project.Budget = Budget || project.Budget;
    project.ManagerId = ManagerId || project.ManagerId;
    project.AllowedLeave = AllowedLeave || project.AllowedLeave;

    await project.save();

    return res.status(200).json({ message: "Project updated successfully", project });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


 module.exports={
        addProject,
        fetchProject,
        deleteProject,
        updateProject
        
    }