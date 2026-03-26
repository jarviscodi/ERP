const db =require("../models")
const holidayModel = db.holidayModel;




const addHoliday = async (req, res) => {
  try {
    const { Date, HolidayName } = req.body;

    // Validation
    if (!Date) {
      return res.status(400).json({ message: "Date is required" });
    }
    if (!HolidayName) {
      return res.status(400).json({ message: "Holiday name is required" });
    }

    // Check for existing holiday by date or name (choose as per business rule)
    const existingHoliday = await holidayModel.findOne({ where: { Date } }); // or use HolidayName

    if (existingHoliday) {
      return res.status(400).json({ message: "Holiday already exists" });
    }

    // Create new holiday
    const newHoliday = await holidayModel.create({ Date, HolidayName });

    res.status(200).json({
      message: "Holiday added successfully",
      newHoliday,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const fetchHoliday=async(req,res)=>{
    try {
        const holidays=await holidayModel.findAll();
        return res.status(200).json({message:"data fetched ",holidays})
    } catch (error) {
        return res.status(500).json({message:error.message})
        
    }
};
const deleteHoliday=async(req,res)=>{
    try {
        const {HolidayName}=req.body;
        if(!HolidayName){
            return res.status(400).json({message:"Holiday Name is required"});
        }
        const holiday=await holidayModel.findOne({where:{
          HolidayName:HolidayName
        }});
        if(!HolidayName){
            return res.status(400).json({message:"Holiday not found"})
        }
        await holiday.destroy({
          where:{
            HolidayName:HolidayName
          }
        });
       return res.status(200).json({message:"Holiday deleted successfully",HolidayName,holiday})
        
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}
module.exports={
    addHoliday,
    fetchHoliday,
    deleteHoliday

}