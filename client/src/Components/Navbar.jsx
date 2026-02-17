import React, { useContext, useState } from "react";
import logo_big from "../assets/logo_big.png";
import cart_icon from "../assets/cart_icon.png"
import './Navbar.css'
import { Outlet, useNavigate } from "react-router-dom";
import { create } from '../Components/component';
import axios from "axios";
import { toast } from "react-toastify";
const Navbar = () => {
    const navigate=useNavigate()
    const [showlogout,setShowlogout]=useState(false);
    const {userData}=useContext(create)
    const [state,setState]=useState("shop")
    const [color,setColor]=useState("light")
    const handlelogout = async () => {
  try {
    const res = await axios.post(
      "http://localhost:1000/api/auth/logout",
      {}, 
      { withCredentials: true } 
    );

    if (res.data.success) {
        navigate('/login')
      toast("Logout successful");
    } else {
      toast("Logout failed");
    }
  } catch (error) {
    console.log(error);
    toast("Server error");
  }
};
const handlecolor=()=>{
  setColor(color==='light'?"dark":"light")
}
  return (
    <div style={{backgroundColor: color==='dark'?'#b1aeae':'#fff', color: color==='dark'?'#050505':'#000000', minHeight: '100vh', transition: 'all 0.3s ease'}}>
    <div className="nav-container">
    <div className="nav-left">
        <img src={logo_big} alt="logo" />
        <h1>SHOPPER</h1>
    </div>
        <ul className="ul">
            <li  onClick={()=>{navigate("/");setState("shop")}}  >Shop{state==='shop'?<hr className="hr"/>:<></>}</li>
            <li onClick={()=>{navigate("/men");setState("men")}}>Men{state==='men'?<hr className="hr"/>:<></>}</li>
            <li onClick={()=>{navigate("/women");setState("women")}}>Women{state==='women'?<hr className="hr"/>:<></>}</li>
            <li onClick={()=>{navigate("/kid");setState("kid")}}>Kids{state==='kid'?<hr className="hr"/>:<></>}</li>
        </ul>
   <button className="btn" onClick={handlecolor}>{color==='light'?'🌙 Dark':'☀️ Light'}</button>
    <div className="right">
       {userData? <span className="username" onClick={()=>setShowlogout(true)}>{userData.name[0]}</span>:<button onClick={()=>navigate('/login')}>Log-in</button>}
        {showlogout && <button onClick={handlelogout} className="logout-btn">Logout</button>}
        <img src={cart_icon} alt="cart" onClick={()=>navigate('/cart')}/>
    </div>
       
    
    </div>
    <Outlet/>
    </div>
  
  );
};

export default Navbar;
