import * as Yup from 'yup';


export const loginSchema=Yup.object({
    email:Yup.string().trim("The mail cannot include space (s) ate start and end").strict(true).required("Please enter mailId"),
    password:Yup.string().required("Please enter Password").trim("Password cannot include space (s) at start and end"),
    captcha:Yup.string().required("Please enter Captcha"),
})