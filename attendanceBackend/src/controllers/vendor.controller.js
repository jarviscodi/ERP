const { vendorModel } = require("../models");

const addVendor = async (req, res) => {
  try {
    // all fields required
    const { id, Vendor } = req.body;
    if (!Vendor) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if a vendor already exists
    const existingVendor = await vendorModel.findOne({ where: { Vendor } });
    if (existingVendor) {
      return res.status(400).json({ message: 'Vendor already exists' });
    }

    // Create a new vendor document
    const newVendor = await vendorModel.create({
      id,
      Vendor
    });

    res.status(201).json({ message: 'Vendor Added Successfully', vendor: newVendor });

  } catch (err) {
    // Log the error for debugging purposes
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
const getAllVendor=async(req,res)=>{
    try{
        const vendors=await vendorModel.findAll();
        res.status(200).json({message:'data fetched successfully',vendors});



    }
    catch(err){
        return res.status(401).send({message:err.message})


    }
}

const deleteVendor = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedCount = await vendorModel.destroy({
      where: { id: id }
    });

    if (deletedCount === 0) {
      return res.status(404).json({ 
        message: `Vendor with ID ${id} not found`
      });
    }

    return res.status(200).json({ 
      message: 'Vendor deleted successfully',
      deletedCount: deletedCount
    });

  } catch (error) {
    console.error('Error in deleteVendor:', error);
    return res.status(500).json({ 
      message: 'Error deleting vendor', 
      error: error.message 
    });
  }
};
const editVendor = async (req, res) => {
  try {
    const { id, Vendor } = req.body;

    if (!id || !Vendor) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const trimmedVendor = Vendor.trim();

    const vendor = await vendorModel.findByPk(id);
    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    // Check for duplicate vendor name
    if (vendor.Vendor !== trimmedVendor) {
      const existingVendor = await vendorModel.findOne({
        where: { Vendor: trimmedVendor },
      });

      if (existingVendor) {
        return res.status(400).json({ message: 'Vendor with this name already exists' });
      }
    }

    await vendor.update({ Vendor: trimmedVendor });

    return res.status(200).json({ message: 'Vendor updated successfully', vendor });
    
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};



module.exports = {
  addVendor,
  getAllVendor,
  editVendor,
  deleteVendor
};