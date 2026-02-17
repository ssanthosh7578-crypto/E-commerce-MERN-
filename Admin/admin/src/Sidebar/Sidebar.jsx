import React from 'react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <aside className="admin-sidebar">
      <div className="brand">Admin Panel</div>
      <nav className="side-nav">
        <NavLink to="/" end className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Dashboard</NavLink>
        <NavLink to="/products" className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Products</NavLink>
        <NavLink to="/settings" className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Settings</NavLink>
      </nav>
      <div className="sidebar-footer">v1.0</div>
    </aside>
  )
}

export default Sidebar
