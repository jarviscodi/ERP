import {useState} from "react";
import axios from "axios";
import {notify} from "../utils/utils";

const CreateAttendance =({onClose})=>{
    const [formData, setFormData] = useState({
        ProjectName:"",
        EmployeeName: "",
        Date: "",
        ReasonforAttendance: "",
        Action: "",
      
      });
      const [isLoading, setIsLoading]=useState(false);
      const [error, setError]=useState("")

      const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
    
}