import React from 'react'; 
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { useState } from 'react';
import Axios from "axios"
import {NavLink, useNavigate} from "react-router-dom"
import { Password } from 'primereact/password';
import { InputMask } from 'primereact/inputmask';
import { setToken } from '../App/authSlice';
import { useDispatch } from 'react-redux';


export default function LoginDemo() {
const navigate2=useNavigate()
const[password2,setPassword2]=useState("")
const[userName2,setUserName2]=useState("")
const[error,setError]=useState("")
const dispatch=useDispatch()
   const connect=async(e)=>{
e.preventDefault()


try{
   const data2=await Axios.post("http://localhost:5000/api/user/login",{userName:userName2,password:password2})
   console.log("abc" ,userName2,data2.data.token);
   dispatch(setToken({token:data2.data.token}))
navigate2("/")
}

catch(err){
       const status=err.response.status
       if(status===400)
       {
             
   setError("נא למלא את כל הפרטים")
       }
       else{
  setError("אחד או יותר מהנתונים שגוי")
       }
}
   }
    return (

        <div className="card" style={{display:"flex",marginTop:"10px",justifyContent:"center",opacity:"80%",alignItems:"center",height:"100vh",borderTop:"solid black 2px",overflow:"hidden",borderBottom:"solid black 2px",backgroundSize:"cover",backgroundImage: 'url("http://localhost:3000/1.png")'}}>
                                              


          <div style={{backgroundColor:"white",borderRadius:"20px",width:"40%"}}>
                  
                <div className=" flex flex-column align-items-center justify-content-center gap-3 py-5" style={{margin:"5%"}}>
                         <label style={{fontSize:'3rem',fontFamily:"Segoe UI"}}>התחברות</label>
<div style={{color:"red"}}>{error}</div>

                    
<div className="p-inputgroup flex-1" style={{width:"50%"}}>
    <InputText style={{display:"flex",textAlign:"end"}} onChange={(e)=>setUserName2(e.target.value)}  placeholder="שם משתמש" />
    <span className="p-inputgroup-addon">
        <i className="pi pi-user"></i>
    </span>
    
</div>

<div className="p-inputgroup flex-1" style={{width:"50%"}}>
    <InputText style={{display:"flex",textAlign:"end"}} onChange={(e)=>setPassword2(e.target.value)} placeholder="סיסמא"/>
    <span className="p-inputgroup-addon">
        <i className="pi pi-key"></i>
    </span>
    
</div>               
     <Button onClick={connect} style={{backgroundColor:"black"}} icon="pi pi-user"  label="התחברות" className="w-100rem mx-auto"></Button>
<label>?עדיין אין לך חשבון אצלינו</label>
                
                <NavLink  to="/Register" style={{textDecoration:"none",color:"goldenrod",display:"flex",gap:"10px",alignItems:"center"}}><i className='pi pi-arrow-left'></i>להרשמה</NavLink>
                </div>
           </div>
        </div>
    )
}

