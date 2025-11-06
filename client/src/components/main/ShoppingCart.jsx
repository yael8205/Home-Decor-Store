import React, { useState, useEffect } from 'react';
import { OrderList } from 'primereact/orderlist';
import Axios from 'axios';
import { InputNumber } from "primereact/inputnumber";
import { InputText } from 'primereact/inputtext';
// import 'primereact/resources/themes/lara-light-blue/theme.css'; 
// import 'primereact/resources/primereact.min.css';
// import 'primeicons/primeicons.css';
import { Button } from 'primereact/button';



const ShoppingCart = () => {
  const [products, setProducts] = useState([]);
  const token = localStorage.getItem("token")
  const [sum, setSum]=useState()

  const fetchdata = async () => {
    try {
      const { data } = await Axios.get("http://localhost:5000/api/shoppingCart/", { headers: { "Authorization": `Bearer ${token}` } })
      setProducts(data)
    }

    catch (err) {
      console.log("errorrr", err);
    }
  }
  useEffect(() => {
    console.log("useeffect");
    fetchdata()
  }, []);


  const updateQty = async (productId, qty) => {
    try {
      console.log("sfdae");
      const { data } = await Axios.post(`http://localhost:5000/api/shoppingCart/${productId}`, { newqty: qty }, { headers: { "Authorization": `Bearer ${token}` } })
      fetchdata()
    }
    catch (err) {
      console.log("error with update the product", err);
    }
  }
  const deleteProduct = async (productId) => {
    console.log(productId);
    try {
      const data = await Axios.delete(`http://localhost:5000/api/shoppingCart/${productId}`, { headers: { "Authorization": `Bearer ${token}` } })
      fetchdata()
    }
    catch (err) {
      console.log("error with delete the product", err);
    }
  }


  function sumPrice (){
    let mySum=0
    products.map((item)=>
    {
      mySum+=item.productId.costProduct*item.qty
  })
  setSum(mySum)
  } 
  
  const itemTemplate = (item) => {
    sumPrice()
    return (

      <div className="flex flex-wrap p-2 align-items-center gap-3">
        <div className="flex-1 flex flex-column gap-2 xl:mr-8">
          <span className="font-bold">{item.productId.nameProduct}</span>
          <div className="flex align-items-center gap-2">
        
            <span>{item.productId.categoryProduct}</span>
          </div>
        </div>
<div style={{display:"flex",flexDirection:"column"}}> <img  style={{width:"60vw"}}className="w-4rem shadow-2 flex-shrink-0 border-round" src={`http://localhost:3000/${item.productId.imageProduct}`} alt={item.productId.nameProduct} />
        <span className="font-bold text-900">${item.productId.costProduct* item.qty}</span></div>
      <div style={{display:"flex",gap:"2%"}}><Button  onClick={()=>{updateQty(item.productId._id,1);sumPrice()}}>+</Button>     
       <InputText style={{width:"3vw",textAlign:"center"}} value={item.qty}></InputText> 

<Button onClick={()=>{updateQty(item.productId._id,-1);sumPrice()}} >-</Button></div>

        {/* <span className="font-bold text-900">{item.qty}</span> */}
        {/* <InputNumber
          value={item.qty}
          onValueChange={(e) => {
            // setValue(e.value);
            if (e.originalEvent) {
              const isIncrement = e.originalEvent.target.classList.contains('pi-plus');
              console.log(isIncrement ? 'Increment button clicked' : 'Decrement button clicked');
              if (isIncrement)
                updateQty(item.productId._id, 1)
              else
                updateQty(item.productId._id, -1)
            }
          }}
          showButtons
          buttonLayout="vertical"
          style={{ width: '4rem' }}
          decrementButtonClassName="p-button-secondary"
          incrementButtonClassName="p-button-secondary"
          incrementButtonIcon="pi pi-plus"
          decrementButtonIcon="pi pi-minus"
        /> */}

        <i className="pi pi-trash" onClick={() => {
          deleteProduct(item._id);
        }}></i>
      </div>

    );
  };





  return (
    <>
    <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
      <div style={{height:"60vh"}} className="card xl:flex xl:justify-content-center">
        <OrderList  dataKey="id" value={products} onChange={(e) => setProducts(e.value)} itemTemplate={itemTemplate} header="לחץ כדי לחפש מוצר בעגלה"  filter filterBy="productId.nameProduct"></OrderList>
      </div>
      <div style={{fontSize:"2rem"}}>סה"כ לתשלום:{sum}</div>
      </div>
    </>
  )
}

export default ShoppingCart