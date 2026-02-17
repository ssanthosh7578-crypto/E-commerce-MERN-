import React from 'react'
import './Navbar.css'
import { Outlet, useNavigate } from 'react-router-dom'
import logo_big from '../assets/logo_big.png'
const Navbar = () => {
  const navigate=useNavigate()
  return (
    <div className='navbar'>
        <div className="logo">
            <img src={logo_big} alt="Logo" />
            <h2>Admin Panel</h2>
        </div>
        <div className="nav-links">
            <ul>
                <li onClick={() => navigate('/products')}>Products</li>
                <li onClick={() => navigate('/settings')}>Settings</li>
            </ul>
        </div>
        <Outlet/>
    </div>
  )
}

export default Navbar