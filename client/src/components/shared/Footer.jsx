import React from 'react'
import { NavLink } from 'react-router-dom'


const Footer = () => {
  return (
    <div>
    <div style={{backgroundColor:"rgb(236, 226, 191)",display:"flex",flexDirection:"row",justifyContent:"space-around",paddingTop:"3%"}}>
      <div style={{display:"flex",flexDirection:"column",gap:"5px"}}>
    <b><label style={{color:"black"}}>שעות פתיחת החנות</label></b>
        <div>___</div>
 <p> :ימים ראשון עד חמישי
</p>      
<p>19:30 – 9:00 
</p>
<p>:יום שישי

</p>
<p>14:00 – 9:00 
</p>
</div>
<div style={{display:"flex",flexDirection:"column",gap:"5px"}}>
  <b>  <label style={{color:"black"}}>דברו איתנו</label></b> 
        <div>___</div>
        <p>ראשון לציון : מורשת ישראל 15 <br></br>קניון הבאר</p>
       
<p>טלפון חנות : 03-6999079
</p>
<p>חנות האינטרנט : ראשון לציון אצ"ל 4
</p>
<p>שירות לקוחות : 052-3267576
</p>
<p>ימים א'-ה' : 9:00-18:00
</p>
<p>שישי : 9:00-14:00
</p>
</div>
      <div style={{display:"flex",flexDirection:"column",gap:"5%"}}>
       <b> <label style={{color:"black"}}>כללי</label></b>
        <div>___</div>   
         <NavLink  style={{textDecoration:"none",color:"black"}} to="/"  onMouseEnter={(e) => e.target.style.color = "white"}
  onMouseLeave={(e) => e.target.style.color = "black"}>לדף הבית</NavLink>
      <NavLink style={{textDecoration:"none",color:"black"}} to="/"   onMouseEnter={(e) => e.target.style.color = "white"}
  onMouseLeave={(e) => e.target.style.color = "black"}>אודות</NavLink>
        <NavLink style={{textDecoration:"none",color:"black"}} to="/"   onMouseEnter={(e) => e.target.style.color = "white"}
  onMouseLeave={(e) => e.target.style.color = "black"}>יצירת קשר</NavLink>
         <NavLink style={{textDecoration:"none",color:"black"}} to="/"   onMouseEnter={(e) => e.target.style.color = "white"}
  onMouseLeave={(e) => e.target.style.color = "black"}>משלוחים</NavLink>
     <NavLink style={{textDecoration:"none",color:"black"}} to="/"   onMouseEnter={(e) => e.target.style.color = "white"}
  onMouseLeave={(e) => e.target.style.color = "black"}>תקנון</NavLink>
      </div>
    
     </div>
     <div style={{backgroundColor:"rgb(236, 226, 191)",textAlign:"start",paddingLeft:"2%",paddingBottom:"2%"}}>©  2025   [Home & Fashion ]כל הזכויות שמורות ל־      
</div>
     </div>
  )
}

export default Footer