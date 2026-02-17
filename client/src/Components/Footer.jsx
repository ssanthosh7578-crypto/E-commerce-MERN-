import React from 'react'
import './Footer.css'
import logo_big from '../assets/logo_big.png'
import instagram_icon from '../assets/instagram_icon.png'
import whatsapp_icon from '../assets/whatsapp_icon.png'
import pintester_icon from '../assets/pintester_icon.png'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const Footer = () => {
 
    const navigate=useNavigate();
  return (
    
    <div className='footer_container'>
        <div className='footer_img'>
            <img src={ logo_big} alt='logo' onClick={()=>window.scrollTo({top:0,behavior:"smooth",cursor:"pointer"})}/>
            <h1>SHOPPER</h1>
        </div>
        <ul className='footer_link'>
           <li>Company</li>
           <li>Products</li>
           <li>Offices</li>
           <li>About</li>
           <li>Contact</li>
        </ul>
        <div className='icon'>
        <div className='icon_img'>
            <img src={whatsapp_icon}alt='whatsapp' />
        </div>
        <div className='icon_img'>
            <img src={instagram_icon} alt='instagram' onClick={()=>window.open(
             `https://www.instagram.com/santho_olympia`, "_blank")}/>
        </div>
        <div className='icon_img'>
            <img src={pintester_icon} alt='pinterest' onClick={()=>window.open(`https://in.pinterest.com/`)}/>
        </div></div>
        <div className='copy'>
        <hr/>
        <p >copyrights @2025- All rights reserved</p>
        </div>
    </div>
  )
}

export default Footer