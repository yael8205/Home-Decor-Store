import {BrowserRouter as Router,Routes,Route  } from "react-router-dom";
import './App.css';
import  Layout from "./components/shared/Layout";
import HomePage from "./components/main/HomePage";
// import About from "./components/main/About";
import Login  from "./components/user/Login";
import Register  from "./components/user/Register";
import Product   from "./components/main/Product";
import { PrimeReactProvider, PrimeReactContext } from 'primereact/api';
import ShoppingCart from "./components/main/ShoppingCart";
import AdminProd from "./components/main/AdminProd";
import SingleProd from "./components/main/SingleProd";
import { useSelector } from "react-redux";


function App() {
  
  const {isUserLoggedIn} =useSelector((state)=>state.auth)

  return (
    <div className="App">
           <Router>
        <Routes>
           
         <Route path="/" element={<Layout/>}>
         <Route index element={<HomePage/>}/>
         {/* <Route path="/About" element={<About/>}/> */}
          <Route path="/Product/:categoryProduct" element={<Product/>}/>
         {!isUserLoggedIn && <Route path="/Login" element={<Login/>}/>} 
         {!isUserLoggedIn&& <Route path="/Register" element={<Register/>} />}
         {/* {isUserLoggedIn&& <Route path="/Logout" element={<Register/>} />} */}
        {isUserLoggedIn && <Route path="/ShoppingCart" element={<ShoppingCart/>}/>}
        <Route path="/Admin" element={<AdminProd/>}/>


         
         </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
