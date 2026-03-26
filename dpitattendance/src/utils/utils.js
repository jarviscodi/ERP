import Cookies from 'js-cookie';
import {  toast } from 'react-toastify';
export const notify=(type,message)=>{
    const option={
        position:"top-center",
        autoClose:"1000",
        hideProgressBar:false,
        closeOnClick:true,
        pauseOnHover:true,
        draggable:true,
        progress:undefined,
        theme:"light"
    };

    if(type==="success"){
        toast.success(message,option)
    } else if(type==="warn"){
        toast.warn(message,option)
    } else if(type==="error"){
        toast.error(message,option)
    }
}
export const removeUserSession=()=>{
    Cookies.remove("session_token");
    Cookies.remove("user");

};