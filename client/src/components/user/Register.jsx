import React from 'react'; 
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { useState } from 'react';
import Axios from "axios"
import {NavLink,useNavigate} from 'react-router-dom';
import { Password } from 'primereact/password';

export default function LoginDemo() {

const[name,setName]=useState("")
const[password,setPassword]=useState("")
const[userName,setUserName]=useState("")
const[email,setEmail]=useState("")
const[phone,setPhone]=useState("")
const[error,setError]=useState("")
const navigate=useNavigate()
const add=async(e)=>{
e.preventDefault()

  try{
    const {data}=await Axios.post("http://localhost:5000/api/user/register",{name,password,userName,email,phone})
   navigate("/Login")

  }
  catch(err){
   const status=err.response.status
   if(status===400)
   {
   setError("נא למלא את כל הפרטים")
   }
   else if(status===409)
   {
          setError("שם המשתמש כבר קיים במערכת")
   }
   else {
    setError("לא ניתן ליצור משתמש חדש,נסה שוב")
   }
  }
}
    return (
     
        <div className="card" style={{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",borderTop:"solid black 5px",overflow:"hidden",borderBottom:"solid black 5px",backgroundSize:"cover",opacity:"80%",backgroundImage: 'url("http://localhost:3000/1.png")'}}>
          <div style={{backgroundColor:"white",borderRadius:"20px",width:"40%"}}>
 
         
                <div className="w-full  flex flex-column align-items-center justify-content-center gap-3 py-5"style={{margin:"3%"}}>
                                            <label style={{fontSize:'3rem',display:'flex',gap:"30px",fontFamily:"Segoe UI"}}>הרשמה</label>
<div style={{color:"red"}}>{error}</div>
                  <div className="p-inputgroup flex-1" style={{width:"45%"}}>
                      <InputText style={{display:"flex",textAlign:"end"}} onChange={(e)=>setUserName(e.target.value)}  placeholder="שם משתמש" />
                      <span className="p-inputgroup-addon">
                          <i className="pi pi-user"></i>
                      </span>
                      
                  </div>
                   <Password style={{display:"flex",textAlign:"start", direction: "rtl",width:"300px" }} placeholder='סיסמא' value={password} onChange={(e) => setPassword(e.target.value)}   toggleMask />
                   
                     <div className="p-inputgroup flex-1" style={{width:"45%"}}>
                         <InputText style={{display:"flex",textAlign:"end"}} onChange={(e)=>setName(e.target.value)}  placeholder="שם משתמש" />
                         <span className="p-inputgroup-addon">
                             <i className="pi pi-user"></i>
                         </span>
                         
                     </div>
                     <div className="p-inputgroup flex-1" style={{width:"45%"}}>
                         <InputText style={{display:"flex",textAlign:"end"}} onChange={(e)=>setEmail(e.target.value)}  placeholder="אימייל" />
                         <span className="p-inputgroup-addon">
                             <i className="pi pi-at"></i>
                         </span>
                         
                     </div>
                    
                    <div className="p-inputgroup flex-1" style={{width:"45%"}}>
                        <InputText style={{display:"flex",textAlign:"end"}} onChange={(e)=>setPhone(e.target.value)}  placeholder="טלפון" />
                        <span className="p-inputgroup-addon">
                            <i className="pi pi-phone"></i>
                        </span>
                        
                    </div>
                    <Button onClick={add} label="הרשמה" icon="pi pi-user-plus" style={{backgroundColor:"black"}} className="w-100rem"></Button>
                    <label>?כבר יש לך חשבון אצלינו</label>

                    <NavLink  to="/Login" style={{textDecoration:"none",color:"goldenrod",display:"flex",gap:"10px",alignItems:"center"}}><i className='pi pi-arrow-left'></i>להתחברות</NavLink>
 </div>
                </div>
            </div>
       
    )
}
