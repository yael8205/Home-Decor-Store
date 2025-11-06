import { data, useParams } from 'react-router-dom';
import Axios from 'axios';
import { Button } from 'primereact/button';
import React, { useState, useEffect } from 'react';


const SingleProd = (props) => {

    return (
        <div style={{display:"flex",flexDirection:"row",gap:"5%"}}>

{      <img style={{height:"45vh",borderRadius:"7%",borderColor:"black"}} src={`http://localhost:3000/${props.image}`} alt={`http://localhost:3000/${props.image}`}/>}
<div style={{display:"flex",flexDirection:"column",gap:"4%"}}>
          <div style={{fontSize:"4vh"}}> <b>{props.name}</b></div>  
       <p style={{fontSize:"2vh"}}> {props.detail}</p>  
       <div style={{fontSize:"2vh"}}><b>{props.cost}ש"ח</b></div>   
</div>
 
        </div>
    )
}

export default SingleProd
